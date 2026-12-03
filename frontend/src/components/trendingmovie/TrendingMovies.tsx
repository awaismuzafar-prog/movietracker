import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { useEffect } from "react";
import { trendingData } from "../../store/slice/trendingslice";
import MovieRow from "../row/MovieRow";
import { MovieCardSkeleton } from "../moviecard/MovieCard";

export default function TrendingMovie() {
  const dispatch = useAppDispatch();
  const trending = useAppSelector((state) => state.trending.data);
  const loading = useAppSelector((state) => state.trending.loading);

  useEffect(() => {
    dispatch(trendingData());
  }, [dispatch]);

  if (loading === "pending" && trending.length === 0) {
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
      title="Trending Today"
      subtitle="What everyone is watching right now"
      movies={trending.slice(0, 12)}
      seeAllTo="/discover"
    />
  );
}
