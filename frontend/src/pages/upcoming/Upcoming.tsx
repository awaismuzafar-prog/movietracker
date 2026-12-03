import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { ReleasData } from "../../store/slice/releaseSlice";
import MovieCard from "../../components/moviecard/MovieCard";

export default function Upcoming() {
  const dispatch = useAppDispatch();
  const release = useAppSelector((state) => state.release.data);
  const loading = useAppSelector((state) => state.release.loading);

  useEffect(() => {
    dispatch(ReleasData());
  }, [dispatch]);

  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <h1 className="text-3xl font-bold text-white">Upcoming Releases</h1>
      <p className="text-slate-400 mt-1">Movies coming soon to cinemas.</p>
      {loading === "pending" && release.length === 0 ? (
        <p className="mt-6 text-slate-400">Loading…</p>
      ) : (
        <div className="mt-6 flex flex-wrap gap-4">
          {release.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </main>
  );
}
