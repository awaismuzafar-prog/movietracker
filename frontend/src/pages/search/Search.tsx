import React, { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useParams } from "react-router-dom";
import { AnyAction, ThunkDispatch } from "@reduxjs/toolkit";
import { Movies } from "../../types/types";
import { useAppSelector } from "../../store/slice/hooks/hooks";
import { searchData } from "../../store/slice/searchslice";
import MovieCard from "../../components/moviecard/MovieCard";

export default function Search() {
  const { query } = useParams<{ query: string }>();
  const dispatch: ThunkDispatch<Movies[], any, AnyAction> = useDispatch();
  const search = useAppSelector((state) => state.search.data);
  const loading = useAppSelector((state) => state.search.loading);

  useEffect(() => {
    if (query) {
      dispatch(searchData({ query }));
    }
  }, [dispatch, query]);

  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <h1 className="text-2xl font-bold text-white">
        Showing search results for: {query}
      </h1>
      <p className="text-slate-400 mt-1">
        {search.length} result{search.length === 1 ? "" : "s"}
      </p>
      {loading === "pending" && search.length === 0 ? (
        <p className="mt-6 text-slate-400">Searching…</p>
      ) : search.length === 0 ? (
        <p className="mt-6 text-slate-400">
          No movies found for “{query}”. Try another title.
        </p>
      ) : (
        <div className="mt-6 flex flex-wrap gap-4">
          {search.map((item) => (
            <MovieCard key={item.id} movie={item} />
          ))}
        </div>
      )}
    </main>
  );
}
