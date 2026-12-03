import React, { useState } from "react";
import { Link } from "react-router-dom";
import { getWatched, removeWatched, WatchedItem } from "../../utils/watched";

export default function Diary() {
  const [items, setItems] = useState<WatchedItem[]>(() => getWatched());
  const avg =
    items.length > 0
      ? items.reduce((sum, item) => sum + item.rating, 0) / items.length
      : null;

  const handleRemove = (id: number) => {
    removeWatched(id);
    setItems(getWatched());
  };

  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <h1 className="text-3xl font-bold text-white">My Diary</h1>
      <p className="text-slate-400 mt-1">
        {items.length === 0
          ? "Movies you rate are logged here with the date you watched them."
          : `${items.length} movie${items.length === 1 ? "" : "s"} logged${
              avg != null ? ` • your average rating ★ ${avg.toFixed(1)}` : ""
            }`}
      </p>

      {items.length === 0 ? (
        <div className="mt-8 glass rounded-2xl p-6 max-w-xl">
          <p className="text-slate-300">
            Nothing logged yet. Open any movie and tap a star to rate it — it
            will appear here with today&apos;s date.
          </p>
          <Link
            to="/"
            className="btn-primary inline-block mt-4 text-white font-medium px-6 py-3 rounded-full"
          >
            Browse popular movies
          </Link>
        </div>
      ) : (
        <div className="mt-8 flex flex-wrap gap-4 pb-10">
          {items.map((movie) => (
            <div
              key={movie.id}
              className="w-[150px] sm:w-[177px] text-center"
            >
              <Link to={`/movie/${movie.id}`}>
                <img
                  loading="lazy"
                  src={`https://image.tmdb.org/t/p/w200/${movie.poster_path}`}
                  alt={`${movie.title} poster`}
                  className="rounded-2xl w-full h-[225px] sm:h-[263px] object-cover"
                />
              </Link>
              <p className="font-medium mt-2 text-white text-sm truncate">
                {movie.title}
              </p>
              <p className="text-gold text-sm">
                {"★".repeat(movie.rating)}
                {"☆".repeat(5 - movie.rating)}
              </p>
              <p className="text-xs text-slate-400">{movie.watchedOn}</p>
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
