import React, { useRef } from "react";
import { Link } from "react-router-dom";
import { Movies } from "../../types/types";
import MovieCard from "../moviecard/MovieCard";

interface MovieRowProps {
  title: string;
  subtitle?: string;
  movies: Movies[];
  seeAllTo?: string;
}

export default function MovieRow({
  title,
  subtitle,
  movies,
  seeAllTo,
}: MovieRowProps) {
  const ref = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: number) =>
    ref.current?.scrollBy({ left: dir * 600, behavior: "smooth" });

  if (movies.length === 0) return null;

  return (
    <section className="mb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">{title}</h2>
          {subtitle && (
            <p className="text-slate-400 text-sm mt-1">{subtitle}</p>
          )}
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {seeAllTo && (
            <Link
              to={seeAllTo}
              className="text-sm text-slate-300 hover:text-white whitespace-nowrap"
            >
              See all →
            </Link>
          )}
          <button
            type="button"
            aria-label="Scroll left"
            onClick={() => scrollBy(-1)}
            className="btn-glass w-9 h-9 rounded-full text-white"
          >
            ‹
          </button>
          <button
            type="button"
            aria-label="Scroll right"
            onClick={() => scrollBy(1)}
            className="btn-glass w-9 h-9 rounded-full text-white"
          >
            ›
          </button>
        </div>
      </div>
      <div
        ref={ref}
        className="mt-4 flex gap-4 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
