import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Movies } from "../../types/types";
import { genreNames } from "../../utils/genres";
import { isInWatchlist, toggleWatchlist } from "../../utils/watchlist";

interface MovieCardProps {
  movie: Movies;
}

export function MovieCardSkeleton() {
  return (
    <div className="w-[150px] sm:w-[177px] shrink-0">
      <div className="skeleton w-full h-[225px] sm:h-[263px] rounded-2xl" />
      <div className="skeleton h-4 rounded mt-2 w-3/4" />
      <div className="skeleton h-3 rounded mt-2 w-1/2" />
    </div>
  );
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [saved, setSaved] = useState(() => isInWatchlist(movie.id));
  const year = movie.release_date ? movie.release_date.slice(0, 4) : "";
  const genres = genreNames(movie.genre_ids).slice(0, 2);

  const handleWatchlist = (e: React.MouseEvent) => {
    e.preventDefault();
    setSaved(toggleWatchlist(movie));
  };

  return (
    <Link
      to={`/movie/${movie.id}`}
      className="group w-[150px] sm:w-[177px] shrink-0 animate-fade-up"
    >
      <div className="relative overflow-hidden rounded-2xl glass transition duration-300 group-hover:-translate-y-1 group-hover:border-white/25 group-hover:shadow-[0_16px_40px_rgba(229,9,20,0.25)]">
        {movie.poster_path ? (
          <img
            loading="lazy"
            src={`https://image.tmdb.org/t/p/w200/${movie.poster_path}`}
            alt={`${movie.title} poster`}
            className="w-full h-[225px] sm:h-[263px] object-cover transition duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-[225px] sm:h-[263px] flex items-center justify-center text-slate-400 text-sm px-2 text-center">
            No poster
          </div>
        )}
        {movie.vote_average != null && movie.vote_average > 0 && (
          <span className="absolute top-2 left-2 glass text-gold text-xs font-bold px-2 py-1 rounded-full">
            ★ {movie.vote_average.toFixed(1)}
          </span>
        )}
        <div className="absolute inset-x-0 bottom-0 p-2 bg-gradient-to-t from-black/85 to-transparent opacity-0 group-hover:opacity-100 transition">
          <div className="flex gap-2">
            <span className="flex-1 text-center text-xs font-bold bg-white text-black rounded-full py-1.5">
              ▶ Details
            </span>
            <button
              type="button"
              onClick={handleWatchlist}
              className="text-xs font-bold btn-glass text-white rounded-full px-2.5 py-1.5"
            >
              {saved ? "✓ Saved" : "+ List"}
            </button>
          </div>
        </div>
      </div>
      <h3 className="mt-2 font-medium text-sm text-white truncate group-hover:text-gold">
        {movie.title}
      </h3>
      <p className="text-xs text-slate-400 truncate">
        {year}
        {genres.length > 0 ? ` • ${genres.join(" / ")}` : ""}
      </p>
    </Link>
  );
}
