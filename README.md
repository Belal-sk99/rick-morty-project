# Rick & Morty Browser (React + TypeScript)

A small React app that uses the **Rick and Morty API** to:

- Browse characters
- Search characters by name
- View a character details page
- Show the list of episodes where the character appeared

---

## Tech Stack

- **React + TypeScript**
- **React Router** (pages & navigation)
- **TanStack Query** (server-state, caching, loading/error states)
- **Zustand** (client-state: search term + pagination page)
- **TailwindCSS + Material UI (MUI)** for styling

---

## Features

### Characters Page

- List characters (paginated)
- Search by name (debounced)
- Handles “no results” case

### Character Details Page

- Character image + basic info
- Fetches and displays all episodes where the character appeared

---

## Project Structure (Core)
src/
  api/
    rickmorty.ts # API functions (characters, character, episodes)
    types.ts # TypeScript types
  store/
    charactersStore.ts # Zustand store (searchTerm, page)
  components/
    CharacterCard.tsx
    SearchInput.tsx
  pages/
    CharactersPage.tsx
    CharacterPage.tsx
  App.tsx
  main.tsx


---

## API Notes

- Search uses the API filter endpoint:
  - `/character/?name=...`
- Episode list is fetched by extracting episode IDs from the character’s `episode` URLs and requesting:
  - `/episode/1,2,3,...`

---
