import React, { useEffect, useRef } from "react";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { trendingData } from "../../store/slice/trendingslice";
import MovieCard, { MovieCardSkeleton } from "../moviecard/MovieCard";

// Netflix-style Top 10: huge outlined rank numbers behind the posters.
export default function Top10Row() {
  const dispatch = useAppDispatch();
  const trending = useAppSelector((state) => state.trending.data);
  const loading = useAppSelector((state) => state.trending.loading);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    dispatch(trendingData());
  }, [dispatch]);

  const scrollBy = (dir: number) =>
    ref.current?.scrollBy({ left: dir * 600, behavior: "smooth" });

  const top10 = trending.slice(0, 10);

  return (
    <section className="mb-12">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Top 10 Movies Today
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            The most watched movies right now
          </p>
        </div>
        <div className="flex gap-2 shrink-0">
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
      {loading === "pending" && top10.length === 0 ? (
        <div className="mt-4 flex gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div
          ref={ref}
          className="mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {top10.map((movie, index) => (
            <div key={movie.id} className="flex items-end shrink-0">
              <span
                aria-hidden="true"
                className="font-black leading-none text-[110px] sm:text-[140px] text-transparent select-none -mr-4 mb-1"
                style={{ WebkitTextStroke: "2px rgba(255,255,255,0.75)" }}
              >
                {index + 1}
              </span>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
