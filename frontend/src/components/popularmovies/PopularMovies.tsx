import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { popularData } from "../../store/slice/popularSlice";
import { Movies } from "../../types/types";
import MovieCard, { MovieCardSkeleton } from "../moviecard/MovieCard";

const PopularMovies: React.FC = () => {
  const dispatch = useAppDispatch();

  const popular: Movies[] = useAppSelector((state) => state.popular.data);
  const loading = useAppSelector((state) => state.popular.loading);

  useEffect(() => {
    dispatch(popularData());
  }, [dispatch]);

  if (loading === "pending" && popular.length === 0) {
    return (
      <div className="flex flex-wrap gap-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-4">
      {popular.slice(0, 10).map((movie) => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};
export default PopularMovies;
