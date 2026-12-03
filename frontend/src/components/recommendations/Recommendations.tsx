import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { recommendationsData } from "../../store/slice/recommendationsSlice";
import MovieCard from "../moviecard/MovieCard";

interface RecommendationsProps {
  movieId: string;
}

const Recommendations: React.FC<RecommendationsProps> = ({ movieId }) => {
  const dispatch = useAppDispatch();
  const recommendations = useAppSelector(
    (state) => state.recommendations.data
  );
  const loading = useAppSelector((state) => state.recommendations.loading);

  useEffect(() => {
    if (movieId) {
      dispatch(recommendationsData({ movieId }));
    }
  }, [dispatch, movieId]);

  if (loading === "pending" && recommendations.length === 0) {
    return <p className="py-4 text-slate-400">Loading recommendations…</p>;
  }

  if (recommendations.length === 0) {
    return null;
  }

  return (
    <section className="mt-10">
      <div className="py-4">
        <h2 className="text-2xl font-bold text-white">Recommended for you</h2>
      </div>
      <div className="flex flex-wrap gap-4 pb-10">
        {recommendations.slice(0, 10).map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
};

export default Recommendations;
