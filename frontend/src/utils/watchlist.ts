import { Genre, Movies } from "../types/types";

export interface WatchlistItem {
  id: number;
  title: string;
  poster_path: string;
  vote_average?: number;
  release_date?: string;
  genres?: Genre[];
}

const STORAGE_KEY = "movie-tracker-watchlist";

export function getWatchlist(): WatchlistItem[] {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  } catch {
    return [];
  }
}

export function isInWatchlist(id: number): boolean {
  return getWatchlist().some((item) => item.id === id);
}

// Adds the movie if it is missing, removes it if it is already saved.
// Returns true when the movie ends up in the watchlist.
export function toggleWatchlist(movie: Movies): boolean {
  const list = getWatchlist();
  const exists = list.some((item) => item.id === movie.id);
  const next = exists
    ? list.filter((item) => item.id !== movie.id)
    : [
        ...list,
        {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path,
          vote_average: movie.vote_average,
          release_date: movie.release_date,
          genres: movie.genres,
        },
      ];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("watchlist-changed"));
  return !exists;
}

export function removeFromWatchlist(id: number): void {
  const next = getWatchlist().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  window.dispatchEvent(new Event("watchlist-changed"));
}
