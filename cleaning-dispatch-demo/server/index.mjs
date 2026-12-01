import http from "node:http";
import { mkdir } from "node:fs/promises";
import { DatabaseSync } from "node:sqlite";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
await mkdir(path.join(__dirname, "data"), { recursive: true });

const db = new DatabaseSync(path.join(__dirname, "data", "dispatch.sqlite"));
db.exec(`
  PRAGMA foreign_keys = ON;

  CREATE TABLE IF NOT EXISTS shifts (
    id INTEGER PRIMARY KEY,
    employee TEXT NOT NULL,
    site TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    status TEXT NOT NULL CHECK (status IN ('Assigned', 'Absent', 'Reassigned'))
  );

  CREATE TABLE IF NOT EXISTS candidates (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    skill TEXT NOT NULL,
    available INTEGER NOT NULL DEFAULT 1,
    reason TEXT
  );

  CREATE TABLE IF NOT EXISTS absences (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shift_id INTEGER NOT NULL,
    reason TEXT NOT NULL,
    reported_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (shift_id) REFERENCES shifts(id)
  );

  CREATE TABLE IF NOT EXISTS replacements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    shift_id INTEGER NOT NULL,
    candidate_id INTEGER NOT NULL,
    assigned_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (shift_id) REFERENCES shifts(id),
    FOREIGN KEY (candidate_id) REFERENCES candidates(id)
  );
`);

const shiftCount = db.prepare("SELECT COUNT(*) AS count FROM shifts").get().count;
if (shiftCount === 0) {
  const insertShift = db.prepare(
    "INSERT INTO shifts (id, employee, site, start_time, end_time, status) VALUES (?, ?, ?, ?, ?, ?)"
  );
  [
    [1, "Anna", "Office A", "06:00", "10:00", "Assigned"],
    [2, "Mikko", "Store B", "08:00", "12:00", "Assigned"],
    [3, "Laura", "Factory C", "07:00", "11:00", "Assigned"],
  ].forEach((shift) => insertShift.run(...shift));
}

const candidateCount = db.prepare("SELECT COUNT(*) AS count FROM candidates").get().count;
if (candidateCount === 0) {
  const insertCandidate = db.prepare(
    "INSERT INTO candidates (id, name, skill, available, reason) VALUES (?, ?, ?, ?, ?)"
  );
  insertCandidate.run(1, "Emma", "Office cleaning", 1, null);
  insertCandidate.run(2, "Jari", "Office cleaning", 1, null);
  insertCandidate.run(3, "Kaisa", "Office cleaning", 0, "Overlapping shift");
}

function sendJson(response, status, body) {
  response.writeHead(status, {
    "Content-Type": "application/json",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(body));
}

async function readJson(request) {
  let body = "";
  for await (const chunk of request) body += chunk;
  if (!body) return {};
  return JSON.parse(body);
}

function getShifts() {
  return db.prepare(`
    SELECT id, employee, site, start_time AS startTime, end_time AS endTime, status
    FROM shifts
    ORDER BY id
  `).all();
}

function getCandidatesForShift(shift) {
  if (shift.site === "Factory C") return [];

  return db.prepare(`
    SELECT id, name, skill, available, reason
    FROM candidates
    ORDER BY id
  `).all().map((candidate) => ({
    ...candidate,
    available: Boolean(candidate.available),
  }));
}

const server = http.createServer(async (request, response) => {
  const url = new URL(request.url, "http://localhost");

  try {
    if (request.method === "GET" && url.pathname === "/api/shifts") {
      sendJson(response, 200, getShifts());
      return;
    }

    const absenceMatch = url.pathname.match(/^\/api\/shifts\/(\d+)\/absence$/);
    if (request.method === "POST" && absenceMatch) {
      const shiftId = Number(absenceMatch[1]);
      const { reason } = await readJson(request);
      const shift = db.prepare("SELECT * FROM shifts WHERE id = ?").get(shiftId);
      if (!shift) {
        sendJson(response, 404, { error: "Vuoroa ei loytynyt." });
        return;
      }

      db.prepare(
        "UPDATE shifts SET status = 'Absent' WHERE id = ?"
      ).run(shiftId);
      db.prepare(
        "INSERT INTO absences (shift_id, reason) VALUES (?, ?)"
      ).run(shiftId, typeof reason === "string" ? reason.trim() : "");

      sendJson(response, 200, {
        shift: getShifts().find((item) => item.id === shiftId),
        candidates: getCandidatesForShift(shift),
      });
      return;
    }

    const assignMatch = url.pathname.match(/^\/api\/shifts\/(\d+)\/assign$/);
    if (request.method === "POST" && assignMatch) {
      const shiftId = Number(assignMatch[1]);
      const { candidateId } = await readJson(request);
      const shift = db.prepare("SELECT * FROM shifts WHERE id = ?").get(shiftId);
      const candidate = db.prepare(
        "SELECT * FROM candidates WHERE id = ?"
      ).get(Number(candidateId));

      if (!shift || !candidate) {
        sendJson(response, 404, { error: "Vuoroa tai korvaajaa ei loytynyt." });
        return;
      }
      if (!candidate.available) {
        sendJson(response, 409, { error: "Korvaaja ei ole saatavilla." });
        return;
      }
      if (shift.site === "Factory C") {
        sendJson(response, 409, { error: "Factory C vaatii esimiehen toimenpiteen." });
        return;
      }

      db.prepare("UPDATE shifts SET employee = ?, status = 'Reassigned' WHERE id = ?")
        .run(candidate.name, shiftId);
      db.prepare(
        "INSERT INTO replacements (shift_id, candidate_id) VALUES (?, ?)"
      ).run(shiftId, candidate.id);

      sendJson(response, 200, {
        shift: getShifts().find((item) => item.id === shiftId),
      });
      return;
    }

    sendJson(response, 404, { error: "API-paaepistetta ei loytynyt." });
  } catch (error) {
    sendJson(response, 400, {
      error: error instanceof SyntaxError ? "Virheellinen JSON." : "Pyynnon kasittely epaonnistui.",
    });
  }
});

server.listen(3001, "0.0.0.0", () => {
  console.log("Dispatch API running at http://localhost:3001");
});
