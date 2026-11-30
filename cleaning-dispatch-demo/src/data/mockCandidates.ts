import type { ReplacementCandidate } from "../types/ReplacementCandidates.ts";

export const mockCandidates: ReplacementCandidate[] = [
  {
    id: 1,
    name: "Emma",
    skill: "Office cleaning",
    available: true,
  },
  {
    id: 2,
    name: "Jari",
    skill: "Office cleaning",
    available: true,
  },
  {
    id: 3,
    name: "Kaisa",
    skill: "Office cleaning",
    available: false,
    reason: "Overlapping shift",
  },
];

export const unavailableCandidates: ReplacementCandidate[] = [
  {
    id: 1,
    name: "Emma",
    skill: "Office cleaning",
    available: false,
    reason: "Overlapping shift",
  },
  {
    id: 2,
    name: "Jari",
    skill: "Office cleaning",
    available: false,
    reason: "Overlapping shift",
  },
];