import { useQuery } from "@tanstack/react-query";
import {
  Alert,
  Box,
  LinearProgress,
  Skeleton,
  Typography,
} from "@mui/material";
import CharacterCard from "../components/CharacterCard";
import SearchInput from "../components/SearchInput";
import { fetchCharacters } from "../api/rickmorty";
import { useCharactersStore } from "../store/charactersStore";
import type { CharactersResponse } from "../api/types";
import Button from "@mui/material/Button";

export default function CharactersPage() {
  const { searchTerm, page, setSearchTerm, setPage } = useCharactersStore();

  const q = useQuery<CharactersResponse | null>({
    queryKey: ["characters", searchTerm, page],
    queryFn: ({ signal }) =>
      fetchCharacters({ name: searchTerm, page }, signal),
    placeholderData: (prev) => prev ?? null,
    staleTime: 30_000,
  });

  const data = q.data;
  const totalPages = data?.info.pages ?? 1;

  const showInitialSkeleton = q.isLoading && !q.data;

  return (
    <div className="flex flex-col gap-10  ">
      <div>
        <Typography variant="h4" fontWeight={900}>
          Characters
        </Typography>
        <Typography className="text-white/60" variant="body2" mt={0.5}>
          Search by name, open a character, and see all episodes.
        </Typography>
      </div>

      <div className="bg-[#aaa1] rounded-xl p-4">
        <div className="flex justify-between items-center px-4 gap-5">
          <div className="flex-4">
            <SearchInput
              value={searchTerm}
              onChange={setSearchTerm}
              onClear={() => setSearchTerm("")}
            />
          </div>

          {/* <div direction="row" spacing={1} alignItems="center"> */}
          <div className="flex-1 flex items-center justify-between">
            <Button
              variant="outlined"
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Prev
            </Button>
            <Typography variant="body2" className="text-white/70">
              {page} / {totalPages}
            </Typography>
            <Button
              variant="outlined"
              disabled={!data?.info.next}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </div>

        {q.isFetching && <LinearProgress className="mt-3" />}
      </div>

      {q.isError && (
        <Alert severity="error">Something went wrong. Try again.</Alert>
      )}

      {!q.isLoading && !q.isError && data === null && (
        <Alert severity="info">
          No results for “{searchTerm}”. Try another name.
        </Alert>
      )}

      {/* Grid */}
      <Box
        className="grid gap-4"
        sx={{
          gridTemplateColumns: {
            xs: "repeat(1, minmax(0, 1fr))",
            sm: "repeat(2, minmax(0, 1fr))",
            md: "repeat(3, minmax(0, 1fr))",
            lg: "repeat(4, minmax(0, 1fr))",
          },
        }}
      >
        {showInitialSkeleton &&
          Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="border border-white/10 bg-white/5 overflow-hidden"
            >
              <Skeleton variant="rectangular" height={180} />
              <Box className="p-4">
                <Skeleton width="70%" />
                <Skeleton width="50%" />
              </Box>
            </div>
          ))}

        {data?.results.map((c) => (
          <CharacterCard key={c.id} c={c} />
        ))}
      </Box>
    </div>
  );
}
