import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  getWatchlist,
  removeFromWatchlist,
  WatchlistItem,
} from "../../utils/watchlist";

export default function Watchlist() {
  const [items, setItems] = useState<WatchlistItem[]>(() => getWatchlist());

  const stats = useMemo(() => {
    const rated = items.filter((i) => i.vote_average != null);
    const avg =
      rated.length > 0
        ? rated.reduce((sum, i) => sum + (i.vote_average || 0), 0) /
          rated.length
        : null;
    const genreCounts = new Map<string, number>();
    items.forEach((item) => {
      (item.genres || []).forEach((g) => {
        genreCounts.set(g.name, (genreCounts.get(g.name) || 0) + 1);
      });
    });
    const topGenres = Array.from(genreCounts.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([name]) => name);
    return { avg, topGenres };
  }, [items]);

  const handleRemove = (id: number) => {
    removeFromWatchlist(id);
    setItems(getWatchlist());
  };

  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <h1 className="text-3xl font-bold text-white">My Watchlist</h1>
      <p className="text-slate-400 mt-1">
        {items.length === 0
          ? "Nothing saved yet. Open a movie and tap “Add to watchlist”."
          : `${items.length} movie${items.length === 1 ? "" : "s"} saved`}
      </p>

      {items.length > 0 && (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl">
          <div className="glass rounded-2xl p-5">
            <p className="text-slate-400 text-sm">Saved movies</p>
            <p className="text-2xl font-bold text-white mt-1">
              {items.length}
            </p>
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="text-slate-400 text-sm">Average rating</p>
            <p className="text-2xl font-bold text-gold mt-1">
              {stats.avg != null ? `★ ${stats.avg.toFixed(1)}` : "-"}
            </p>
          </div>
          <div className="glass rounded-2xl p-5">
            <p className="text-slate-400 text-sm">Favourite genres</p>
            <p className="text-lg font-bold text-white mt-1">
              {stats.topGenres.length > 0
                ? stats.topGenres.join(", ")
                : "-"}
            </p>
          </div>
        </div>
      )}

      {items.length === 0 ? (
        <div className="mt-8">
          <Link to="/" className="underline text-white">
            Browse popular movies
          </Link>
        </div>
      ) : (
        <div className="mt-8 flex flex-wrap gap-4 pb-10">
          {items.map((movie) => (
            <div key={movie.id} className="text-center w-[150px] sm:w-[177px]">
              {movie.poster_path && (
                <Link to={`/movie/${movie.id}`}>
                  <img
                    loading="lazy"
                    src={`https://image.tmdb.org/t/p/w200/${movie.poster_path}`}
                    alt={`${movie.title} poster`}
                    className="rounded-2xl w-full h-[225px] sm:h-[263px] object-cover"
                  />
                </Link>
              )}
              <p className="font-medium mt-2 text-white text-sm truncate">
                {movie.title}
              </p>
              {movie.vote_average != null && (
                <p className="text-gold text-xs font-bold">
                  ★ {movie.vote_average.toFixed(1)}
                </p>
              )}
              <button
                type="button"
                onClick={() => handleRemove(movie.id)}
                className="mt-2 px-3 py-1 btn-glass rounded-full text-slate-300 text-sm hover:text-white"
              >
                Remove
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
