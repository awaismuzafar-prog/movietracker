import React, { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { topRatedData } from "../../store/slice/topRatedSlice";
import MovieRow from "../row/MovieRow";
import { MovieCardSkeleton } from "../moviecard/MovieCard";

export default function TopRatedRow() {
  const dispatch = useAppDispatch();
  const topRated = useAppSelector((state) => state.topRated.data);
  const loading = useAppSelector((state) => state.topRated.loading);

  useEffect(() => {
    dispatch(topRatedData());
  }, [dispatch]);

  if (loading === "pending" && topRated.length === 0) {
    return (
      <div className="flex gap-4 overflow-hidden mb-12">
        {Array.from({ length: 5 }).map((_, i) => (
          <MovieCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  return (
    <MovieRow
      title="Top Rated"
      subtitle="The highest rated movies of all time"
      movies={topRated.slice(0, 12)}
      seeAllTo="/top-rated"
    />
  );
}
