// Letterboxd-style diary: movies the user watched, with a 1-5 star rating
// and the date they were logged. Stored in localStorage.
export interface WatchedItem {
  id: number;
  title: string;
  poster_path: string;
  rating: number; // 1-5
  watchedOn: string; // YYYY-MM-DD
}

const STORAGE_KEY = "movie-tracker-watched";

export function getWatched(): WatchedItem[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as WatchedItem[]) : [];
  } catch {
    return [];
  }
}

export function getWatchedRating(id: number): number {
  return getWatched().find((item) => item.id === id)?.rating || 0;
}

export function setWatchedRating(
  movie: { id: number; title: string; poster_path: string },
  rating: number
): void {
  const today = new Date().toISOString().slice(0, 10);
  const next = getWatched().filter((item) => item.id !== movie.id);
  next.unshift({
    id: movie.id,
    title: movie.title,
    poster_path: movie.poster_path,
    rating,
    watchedOn: today,
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}

export function removeWatched(id: number): void {
  const next = getWatched().filter((item) => item.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
}
