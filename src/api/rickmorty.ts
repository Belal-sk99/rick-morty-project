import type { Character, CharactersResponse, Episode } from "./types";

const BASE = "https://rickandmortyapi.com/api";

async function safeJson<T>(res: Response): Promise<T> {
  const data = (await res.json()) as T;
  return data;
}

export async function fetchCharacters(
  params: { name?: string; page?: number },
  signal?: AbortSignal
): Promise<CharactersResponse | null> {
  const sp = new URLSearchParams();
  if (params.page) sp.set("page", String(params.page));
  if (params.name?.trim()) sp.set("name", params.name.trim());

  const res = await fetch(`${BASE}/character/?${sp.toString()}`, { signal });

  // Important: filter queries return 404 when no matches
  if (res.status === 404) return null;

  if (!res.ok) throw new Error(`Failed to load characters (${res.status})`);
  return safeJson<CharactersResponse>(res);
}

export async function fetchCharacter(
  id: number,
  signal?: AbortSignal
): Promise<Character> {
  const res = await fetch(`${BASE}/character/${id}`, { signal });
  if (!res.ok) throw new Error(`Failed to load character (${res.status})`);
  return safeJson<Character>(res);
}

function episodeIds(urls: string[]): number[] {
  return urls
    .map((u) => Number(u.split("/").pop()))
    .filter((n) => Number.isFinite(n) && n > 0);
}

export async function fetchEpisodes(
  episodeUrls: string[],
  signal?: AbortSignal
): Promise<Episode[]> {
  const ids = episodeIds(episodeUrls);
  if (ids.length === 0) return [];

  const res = await fetch(`${BASE}/episode/${ids.join(",")}`, { signal });
  if (!res.ok) throw new Error(`Failed to load episodes (${res.status})`);

  const data = await safeJson<Episode | Episode[]>(res);
  return Array.isArray(data) ? data : [data];
}
