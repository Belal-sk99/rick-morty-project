import { create } from "zustand";

type CharactersState = {
  searchTerm: string;
  page: number;
  setSearchTerm: (v: string) => void;
  setPage: (p: number) => void;
};

export const useCharactersStore = create<CharactersState>((set) => ({
  searchTerm: "",
  page: 1,
  setSearchTerm: (v) => set({ searchTerm: v, page: 1 }), // reset page on new search
  setPage: (p) => set({ page: p }),
}));
