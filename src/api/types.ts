export type ApiInfo = {
  count: number;
  pages: number;
  next: string | null;
  prev: string | null;
};

export type Character = {
  id: number;
  name: string;
  status: "Alive" | "Dead" | "unknown";
  species: string;
  type: string;
  gender: "Female" | "Male" | "Genderless" | "unknown";
  origin: { name: string; url: string };
  location: { name: string; url: string };
  image: string;
  episode: string[]; // episode URLs
  url: string;
  created: string;
};

export type CharactersResponse = {
  info: ApiInfo;
  results: Character[];
};

export type Episode = {
  id: number;
  name: string;
  air_date: string;
  episode: string; // e.g. S01E01
  characters: string[];
  url: string;
  created: string;
};
