import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { topRatedData } from "../../store/slice/topRatedSlice";
import MovieCard from "../../components/moviecard/MovieCard";

export default function TopRated() {
  const dispatch = useAppDispatch();
  const topRated = useAppSelector((state) => state.topRated.data);
  const loading = useAppSelector((state) => state.topRated.loading);

  useEffect(() => {
    dispatch(topRatedData());
  }, [dispatch]);

  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <h1 className="text-3xl font-bold text-white">Top Rated Movies</h1>
      <p className="text-slate-400 mt-1">
        The highest rated movies of all time, ranked by TMDB users.
      </p>
      {loading === "pending" && topRated.length === 0 ? (
        <p className="mt-6 text-slate-400">Loading…</p>
      ) : (
        <div className="mt-6 flex flex-wrap gap-4">
          {topRated.map((movie, index) => (
            <div key={movie.id} className="relative">
              <span className="absolute -top-2 -left-2 z-10 bg-brand text-white text-xs font-bold w-7 h-7 rounded-full flex items-center justify-center">
                {index + 1}
              </span>
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
