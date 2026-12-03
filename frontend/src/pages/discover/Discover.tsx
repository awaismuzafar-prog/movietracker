import React, { useEffect, useState } from "react";
import AxiosInstance from "../../config/AxiosInstance";
import { Genre } from "../../types/types";
import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import { discoverData } from "../../store/slice/discoverSlice";
import { useSearchParams } from "react-router-dom";
import MovieCard, {
  MovieCardSkeleton,
} from "../../components/moviecard/MovieCard";

const SORT_OPTIONS = [
  { value: "popularity.desc", label: "Most Popular" },
  { value: "vote_average.desc", label: "Highest Rated" },
  { value: "primary_release_date.desc", label: "Newest" },
  { value: "primary_release_date.asc", label: "Oldest" },
];

const YEARS = Array.from({ length: 27 }, (_, i) => String(2026 - i));

export default function Discover() {
  const dispatch = useAppDispatch();
  const { data, loading, page, totalPages } = useAppSelector(
    (state) => state.discover
  );
  const [genreList, setGenreList] = useState<Genre[]>([]);
  const [searchParams] = useSearchParams();
  const genreParam = searchParams.get("genre");
  const [selectedGenres, setSelectedGenres] = useState<number[]>(
    genreParam ? [Number(genreParam)] : []
  );
  const [sortBy, setSortBy] = useState("popularity.desc");

  useEffect(() => {
    if (genreParam) {
      setSelectedGenres([Number(genreParam)]);
    }
  }, [genreParam]);
  const [year, setYear] = useState("");

  useEffect(() => {
    const apiKey = process.env.REACT_APP_API_KEY;
    AxiosInstance.get(
      `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`
    )
      .then((res) => setGenreList(res.data.genres as Genre[]))
      .catch(() => {});
  }, []);

  useEffect(() => {
    dispatch(
      discoverData({
        page: 1,
        genres: selectedGenres.join(","),
        sortBy,
        year: year || undefined,
      })
    );
  }, [dispatch, selectedGenres, sortBy, year]);

  const toggleGenre = (id: number) => {
    setSelectedGenres((prev) =>
      prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]
    );
  };

  const loadMore = () => {
    dispatch(
      discoverData({
        page: page + 1,
        genres: selectedGenres.join(","),
        sortBy,
        year: year || undefined,
      })
    );
  };

  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <h1 className="text-3xl font-bold text-white">Discover Movies</h1>
      <p className="text-slate-400 mt-1">
        Filter by genre, year and sorting to find your next movie.
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setSelectedGenres([])}
          className={`px-4 py-2 rounded-full text-sm font-medium border ${
            selectedGenres.length === 0
              ? "chip-active border-transparent"
              : "glass border-white/10 text-slate-300 hover:text-white"
          }`}
        >
          All Genres
        </button>
        {genreList.map((genre) => {
          const active = selectedGenres.includes(genre.id);
          return (
            <button
              key={genre.id}
              type="button"
              onClick={() => toggleGenre(genre.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium border ${
                active
                  ? "chip-active border-transparent"
                  : "glass border-white/10 text-slate-300 hover:text-white"
              }`}
            >
              {genre.name}
            </button>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="glass border-white/10 text-white text-sm rounded-full px-4 py-2 outline-none"
        >
          {SORT_OPTIONS.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <select
          value={year}
          onChange={(e) => setYear(e.target.value)}
          className="glass border-white/10 text-white text-sm rounded-full px-4 py-2 outline-none"
        >
          <option value="">All Years</option>
          {YEARS.map((y) => (
            <option key={y} value={y}>
              {y}
            </option>
          ))}
        </select>
        {(selectedGenres.length > 0 || sortBy !== "popularity.desc" || year) && (
          <button
            type="button"
            onClick={() => {
              setSelectedGenres([]);
              setSortBy("popularity.desc");
              setYear("");
            }}
            className="text-sm text-slate-300 underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {loading === "pending" && data.length === 0 ? (
        <div className="mt-8 flex flex-wrap gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : data.length === 0 ? (
        <p className="mt-8 text-slate-400">
          No movies found. Try different filters.
        </p>
      ) : (
        <>
          <div className="mt-6 flex flex-wrap gap-4">
            {data.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
          {page < totalPages && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={loadMore}
                disabled={loading === "pending"}
                className="btn-primary disabled:opacity-50 text-white font-medium px-8 py-3 rounded-full"
              >
                {loading === "pending" ? "Loading…" : "Load more"}
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
}
