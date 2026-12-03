import React, { useEffect, useState } from "react";
import AxiosInstance from "../../config/AxiosInstance";
import { Genre, Movies } from "../../types/types";
import MovieCard, { MovieCardSkeleton } from "../moviecard/MovieCard";

export default function GenreTabs() {
  const [genreList, setGenreList] = useState<Genre[]>([]);
  const [selected, setSelected] = useState<number>(28);
  const [movies, setMovies] = useState<Movies[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const apiKey = process.env.REACT_APP_API_KEY;
    AxiosInstance.get(
      `https://api.themoviedb.org/3/genre/movie/list?api_key=${apiKey}`
    )
      .then((res) => setGenreList((res.data.genres as Genre[]).slice(0, 12)))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const apiKey = process.env.REACT_APP_API_KEY;
    setLoading(true);
    AxiosInstance.get(
      `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${selected}&sort_by=popularity.desc`
    )
      .then((res) =>
        setMovies((res.data.results as Movies[]).slice(0, 10))
      )
      .catch(() => setMovies([]))
      .finally(() => setLoading(false));
  }, [selected]);

  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold text-white">Browse by Genre</h2>
      <p className="text-slate-400 text-sm mt-1">
        Pick a genre and find something to watch
      </p>
      <div className="mt-4 flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {genreList.map((genre) => (
          <button
            key={genre.id}
            type="button"
            onClick={() => setSelected(genre.id)}
            className={`shrink-0 px-5 py-2.5 rounded-full text-sm font-medium border transition ${
              selected === genre.id
                ? "chip-active border-transparent"
                : "glass text-slate-200 hover:text-white"
            }`}
          >
            {genre.name}
          </button>
        ))}
      </div>
      {loading ? (
        <div className="mt-4 flex flex-wrap gap-4">
          {Array.from({ length: 5 }).map((_, i) => (
            <MovieCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div className="mt-4 flex flex-wrap gap-4">
          {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      )}
    </section>
  );
}
