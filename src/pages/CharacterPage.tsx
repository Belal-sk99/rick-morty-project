import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { fetchCharacter, fetchEpisodes } from "../api/rickmorty";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Divider,
  List,
  ListItem,
  ListItemText,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";

export default function CharacterPage() {
  const id = Number(useParams().id);

  const characterQ = useQuery({
    queryKey: ["character", id],
    queryFn: ({ signal }) => fetchCharacter(id, signal),
    enabled: Number.isFinite(id) && id > 0,
    staleTime: 60_000,
  });

  const episodesQ = useQuery({
    queryKey: ["episodes", id],
    queryFn: ({ signal }) =>
      fetchEpisodes(characterQ.data?.episode ?? [], signal),
    enabled: !!characterQ.data,
    staleTime: 5 * 60_000,
  });

  if (characterQ.isLoading) {
    return (
      <Stack spacing={2}>
        <Skeleton width={140} />
        <Paper elevation={0} className="border border-white/10 bg-white/5 p-4">
          <Skeleton variant="rectangular" height={220} />
          <Skeleton className="mt-3" width="60%" />
        </Paper>
      </Stack>
    );
  }

  if (characterQ.isError || !characterQ.data) {
    return (
      <Stack spacing={2}>
        <Alert severity="error">Character not found.</Alert>
        <Button component={Link} to="/" variant="outlined">
          Back to list
        </Button>
      </Stack>
    );
  }

  const c = characterQ.data;

  return (
    <Stack spacing={2}>
      <Button component={Link} to="/" variant="text" className="w-fit">
        ← Back
      </Button>

      <Card
        elevation={0}
        className="border border-white/10 bg-white/5 backdrop-blur overflow-hidden"
      >
        <Box className="grid gap-0 md:grid-cols-[260px_1fr]">
          <CardMedia
            component="img"
            image={c.image}
            alt={c.name}
            className="h-[260px] md:h-full"
          />
          <CardContent>
            <Stack spacing={1}>
              <Typography variant="h4" fontWeight={900}>
                {c.name}
              </Typography>

              <Stack direction="row" spacing={1} flexWrap="wrap">
                <Chip size="small" label={c.status} variant="outlined" />
                <Chip size="small" label={c.species} variant="outlined" />
                <Chip size="small" label={c.gender} variant="outlined" />
              </Stack>

              <Divider className="my-2 border-white/10" />

              <Typography className="text-white/70" variant="body2">
                <b>Origin:</b> {c.origin.name}
              </Typography>
              <Typography className="text-white/70" variant="body2">
                <b>Location:</b> {c.location.name}
              </Typography>
            </Stack>
          </CardContent>
        </Box>
      </Card>

      <Paper
        elevation={0}
        className="border border-white/10 bg-white/5 backdrop-blur p-4"
      >
        <Typography variant="h6" fontWeight={800}>
          Episodes
        </Typography>

        {episodesQ.isLoading && (
          <Typography className="text-white/60">Loading episodes...</Typography>
        )}
        {episodesQ.isError && (
          <Alert severity="warning">Failed to load episodes.</Alert>
        )}

        {episodesQ.data && (
          <List dense>
            {episodesQ.data.map((e) => (
              <ListItem key={e.id} disableGutters>
                <ListItemText
                  primary={`${e.episode} — ${e.name}`}
                  secondary={e.air_date}
                  primaryTypographyProps={{ fontWeight: 700 }}
                />
              </ListItem>
            ))}
          </List>
        )}
      </Paper>
    </Stack>
  );
}
