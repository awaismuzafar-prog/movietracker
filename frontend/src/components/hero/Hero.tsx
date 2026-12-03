import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AxiosInstance from "../../config/AxiosInstance";
import { Movies } from "../../types/types";
import { genreNames } from "../../utils/genres";
import { isInWatchlist, toggleWatchlist } from "../../utils/watchlist";

export default function Hero() {
  const [featured, setFeatured] = useState<Movies | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const apiKey = process.env.REACT_APP_API_KEY;
    AxiosInstance.get(
      `https://api.themoviedb.org/3/trending/movie/week?api_key=${apiKey}`
    )
      .then((res) => {
        const list = (res.data.results as Movies[]).filter(
          (m) => m.backdrop_path
        );
        const pick = list[0] || null;
        setFeatured(pick);
        if (pick) setSaved(isInWatchlist(pick.id));
      })
      .catch(() => {});
  }, []);

  if (!featured) {
    return null;
  }

  const year = featured.release_date
    ? featured.release_date.slice(0, 4)
    : "";
  const genres = genreNames(featured.genre_ids).slice(0, 3);

  return (
    <section className="relative rounded-[2rem] overflow-hidden mb-12 animate-fade-up">
      {featured.backdrop_path && (
        <img
          src={`https://image.tmdb.org/t/p/w1280/${featured.backdrop_path}`}
          alt={`${featured.title} backdrop`}
          className="w-full h-[480px] sm:h-[560px] object-cover"
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-[#070b14] via-[#070b14]/55 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#070b14]/80 via-transparent to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
        <span className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold text-white">
          <span className="w-2 h-2 rounded-full bg-brand animate-pulse" />
          🔥 #1 Trending this week
        </span>
        <h1 className="mt-4 text-4xl sm:text-6xl font-black text-white max-w-3xl leading-tight drop-shadow-lg">
          {featured.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm">
          {featured.vote_average != null && (
            <span className="glass text-gold font-bold px-3 py-1 rounded-full">
              ★ {featured.vote_average.toFixed(1)}
            </span>
          )}
          {year && (
            <span className="glass px-3 py-1 rounded-full text-white">
              {year}
            </span>
          )}
          {genres.map((genre) => (
            <span
              key={genre}
              className="glass px-3 py-1 rounded-full text-slate-200"
            >
              {genre}
            </span>
          ))}
        </div>
        <p className="mt-4 text-slate-200 text-sm sm:text-base max-w-2xl line-clamp-3 drop-shadow">
          {featured.overview}
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            to={`/movie/${featured.id}`}
            className="btn-primary text-white font-bold px-7 py-3.5 rounded-full"
          >
            ▶ View Details
          </Link>
          <button
            type="button"
            onClick={() => setSaved(toggleWatchlist(featured))}
            className="btn-glass text-white font-medium px-7 py-3.5 rounded-full"
          >
            {saved ? "✓ In watchlist" : "+ Watchlist"}
          </button>
        </div>
      </div>
    </section>
  );
}
