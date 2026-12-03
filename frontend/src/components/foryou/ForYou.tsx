import React, { useEffect, useState } from "react";
import AxiosInstance from "../../config/AxiosInstance";
import { Movies } from "../../types/types";
import { getWatchlist } from "../../utils/watchlist";
import { GENRE_MAP } from "../../utils/genres";
import MovieCard from "../moviecard/MovieCard";

// Local Python ML recommender (Flask, TF-IDF + cosine similarity).
// Run it with:  cd python-recommender && python app.py
const ML_API = "http://localhost:5000";

const NAME_TO_ID: Record<string, number> = Object.fromEntries(
  Object.entries(GENRE_MAP).map(([id, name]) => [name, Number(id)])
);

interface MlResult {
  id: number;
  title: string;
  poster_path: string;
  vote_average: number;
  vote_count: number;
  release_date: string;
  overview: string;
  genres: string[];
  score: number;
}

// Personal picks: tries the Python ML model first (recommendations based on
// the movies in the watchlist). If the ML server is not running, falls back
// to genre-based picks from TMDB.
export default function ForYou() {
  const [movies, setMovies] = useState<Movies[]>([]);
  const [genreNames, setGenreNames] = useState<string[]>([]);
  const [mlPowered, setMlPowered] = useState(false);

  useEffect(() => {
    const saved = getWatchlist();
    if (saved.length === 0) return;

    const fallbackToTmdb = () => {
      const counts = new Map<number, { name: string; count: number }>();
      saved.forEach((item) => {
        (item.genres || []).forEach((g) => {
          const entry = counts.get(g.id) || { name: g.name, count: 0 };
          entry.count += 1;
          counts.set(g.id, entry);
        });
      });
      const top = Array.from(counts.entries())
        .sort((a, b) => b[1].count - a[1].count)
        .slice(0, 2);
      if (top.length === 0) return;

      setGenreNames(top.map(([, v]) => v.name));
      const apiKey = process.env.REACT_APP_API_KEY;
      const genreIds = top.map(([id]) => id).join(",");
      AxiosInstance.get(
        `https://api.themoviedb.org/3/discover/movie?api_key=${apiKey}&with_genres=${genreIds}&sort_by=vote_average.desc&vote_count.gte=500`
      )
        .then((res) => {
          const savedIds = new Set(saved.map((item) => item.id));
          const list = (res.data.results as Movies[])
            .filter((m) => !savedIds.has(m.id))
            .slice(0, 10);
          setMovies(list);
        })
        .catch(() => {});
    };

    const ids = saved.map((item) => item.id).join(",");
    fetch(`${ML_API}/recommend?movie_ids=${ids}&limit=10`)
      .then((res) => {
        if (!res.ok) throw new Error("ML API unavailable");
        return res.json();
      })
      .then((data) => {
        const results = (data.results || []) as MlResult[];
        if (results.length === 0) {
          fallbackToTmdb();
          return;
        }
        setMlPowered(true);
        setMovies(
          results.map(
            (r): Movies => ({
              id: r.id,
              title: r.title,
              original_title: r.title,
              poster_path: r.poster_path,
              backdrop_path: "",
              overview: r.overview,
              vote_average: r.vote_average,
              vote_count: r.vote_count,
              release_date: r.release_date,
              genre_ids: (r.genres || [])
                .map((name) => NAME_TO_ID[name])
                .filter((id): id is number => Boolean(id)),
            })
          )
        );
      })
      .catch(() => fallbackToTmdb());
  }, []);

  if (movies.length === 0) {
    return null;
  }

  return (
    <section className="mb-10">
      <h2 className="text-2xl font-bold text-white">Picked for you</h2>
      <p className="text-slate-400 text-sm mt-1">
        {mlPowered ? (
          <>
            🤖 Recommended by your machine-learning model — based on your
            watchlist
          </>
        ) : (
          <>Based on your watchlist — you like {genreNames.join(" & ")}</>
        )}
      </p>
      <div className="mt-4 flex gap-4 overflow-x-auto pb-2">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </section>
  );
}
