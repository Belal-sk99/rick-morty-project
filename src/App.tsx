import { Routes, Route, Navigate, Link as RouterLink } from "react-router-dom";
import { AppBar, Box, Typography } from "@mui/material";
import CharactersPage from "./pages/CharactersPage";
import CharacterPage from "./pages/CharacterPage";

export default function App() {
  return (
    <Box className="min-h-screen bg-linear-to-b from-zinc-950 via-zinc-950 to-zinc-900">
      <AppBar position="sticky" elevation={0} color="transparent">
        <div className="backdrop-blur border-b-2 border-white/10 p-2">
          <div className="flex items-center justify-between max-w-lg">
            <Typography
              component={RouterLink}
              to="/"
              variant="h6"
              sx={{ textDecoration: "none", color: "inherit", fontWeight: 700 }}
            >
              Rick & Morty Browser
            </Typography>
          </div>
        </div>
      </AppBar>

      <div className="p-10">
        <Routes>
          <Route path="/" element={<CharactersPage />} />
          <Route path="/characters/:id" element={<CharacterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Box>
  );
}
