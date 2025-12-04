import { Link } from "react-router-dom";
import type { Character } from "../api/types";
import {
  Card,
  CardActionArea,
  CardContent,
  CardMedia,
  Chip,
  Stack,
  Typography,
} from "@mui/material";

function statusColor(status: Character["status"]) {
  if (status === "Alive") return "success";
  if (status === "Dead") return "error";
  return "default";
}

export default function CharacterCard({ c }: { c: Character }) {
  return (
    <Card
      className="border border-white/10 bg-white/5 backdrop-blur"
      elevation={0}
    >
      <CardActionArea component={Link} to={`/characters/${c.id}`}>
        <CardMedia component="img" height="180" image={c.image} alt={c.name} />

        <CardContent>
          <Typography variant="subtitle1" fontWeight={800} noWrap>
            {c.name}
          </Typography>

          <Stack direction="row" spacing={1} mt={1} flexWrap="wrap">
            <Chip
              size="small"
              label={c.status}
              color={statusColor(c.status)}
              variant="outlined"
            />
            <Chip size="small" label={c.species} variant="outlined" />
          </Stack>

          <Typography variant="body2" className="text-white/60" mt={1} noWrap>
            Last seen: {c.location.name}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}
