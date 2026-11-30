import {
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Stack,
} from "@mui/material";

import type { ReplacementCandidate } from "../types/ReplacementCandidates.ts";

interface Props {
  candidates: ReplacementCandidate[];
  onAssign: (candidate: ReplacementCandidate) => void;
}

export default function ReplacementCandidates({
  candidates,
  onAssign,
}: Props) {
  return (
    <Card sx={{ mt: 4 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Suggested Replacements
        </Typography>

        <Stack spacing={2}>
          {candidates.map((candidate) => (
            <Card
              key={candidate.id}
              variant="outlined"
            >
              <CardContent>
                <Typography variant="subtitle1">
                  {candidate.name}
                </Typography>

                <Typography color="text.secondary">
                  {candidate.skill}
                </Typography>

                {candidate.available ? (
                  <>
                    <Chip
                      label="Available"
                      color="success"
                      size="small"
                      sx={{ mt: 1, mr: 2 }}
                    />

                    <Button
                      size="small"
                      variant="contained"
                      onClick={() => onAssign(candidate)}
                    >
                      Assign
                    </Button>
                  </>
                ) : (
                  <Chip
                    label={candidate.reason}
                    color="error"
                    size="small"
                    sx={{ mt: 1 }}
                  />
                )}
              </CardContent>
            </Card>
          ))}
        </Stack>
      </CardContent>
    </Card>
  );
}