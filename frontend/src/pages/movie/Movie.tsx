import { useAppDispatch, useAppSelector } from "../../store/slice/hooks/hooks";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import image5 from "../../assets/logo.png";
import { movieData } from "../../store/slice/movieslice";
import {
  movieCredits,
  movieReviews,
  movieVideos,
} from "../../store/slice/detailsSlice";
import Recommendations from "../../components/recommendations/Recommendations";
import { isInWatchlist, toggleWatchlist } from "../../utils/watchlist";
import {
  getWatchedRating,
  removeWatched,
  setWatchedRating,
} from "../../utils/watched";

type Tab = "overview" | "cast" | "reviews" | "trailer";

const TABS: { id: Tab; label: string }[] = [
  { id: "overview", label: "Overview" },
  { id: "cast", label: "Cast" },
  { id: "reviews", label: "Reviews" },
  { id: "trailer", label: "Trailer" },
];

const Movie: React.FC = () => {
  const dispatch = useAppDispatch();
  const { movieId } = useParams<{ movieId: string }>();
  const movie = useAppSelector((state) => state.movie.data);
  const cast = useAppSelector((state) => state.details.cast);
  const videos = useAppSelector((state) => state.details.videos);
  const reviews = useAppSelector((state) => state.details.reviews);
  const [inWatchlist, setInWatchlist] = useState(false);
  const [myRating, setMyRating] = useState(0);
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  useEffect(() => {
    if (movieId) {
      dispatch(movieData({ movieId }));
      dispatch(movieCredits({ movieId }));
      dispatch(movieVideos({ movieId }));
      dispatch(movieReviews({ movieId }));
      setInWatchlist(isInWatchlist(Number(movieId)));
      setMyRating(getWatchedRating(Number(movieId)));
      setActiveTab("overview");
    }
  }, [dispatch, movieId]);

  const handleWatchlist = () => {
    if (!movie) return;
    setInWatchlist(toggleWatchlist(movie));
  };

  const handleRate = (stars: number) => {
    if (!movie) return;
    if (myRating === stars) {
      removeWatched(movie.id);
      setMyRating(0);
    } else {
      setWatchedRating(
        {
          id: movie.id,
          title: movie.title,
          poster_path: movie.poster_path || "",
        },
        stars
      );
      setMyRating(stars);
    }
  };

  const trailer =
    videos.find((v) => v.site === "YouTube" && v.type === "Trailer") ||
    videos.find((v) => v.site === "YouTube");

  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h1 className="font-roboto font-bold text-4xl sm:text-5xl text-white">
          {movie && movie.original_title}
        </h1>
        <button
          type="button"
          onClick={handleWatchlist}
          className="flex items-center font-medium rounded-full btn-glass text-white px-5 py-3"
        >
          <img src={image5} alt="Logo" className="w-6 h-6" />
          <span className="ml-2 font-roboto font-medium">
            {inWatchlist ? "✓ In watchlist" : "Add to watchlist"}
          </span>
        </button>
      </div>

      <div className="mt-6 flex flex-col lg:flex-row gap-8">
        {movie && movie.poster_path && (
          <img
            src={`https://image.tmdb.org/t/p/w300/${movie.poster_path}`}
            alt={`Poster for ${movie.original_title}`}
            className="rounded-2xl w-[220px] sm:w-[300px] shrink-0"
          />
        )}
        <div className="flex-1">
          <div className="flex flex-wrap gap-2">
            {movie?.genres && movie.genres.length > 0 ? (
              movie.genres.map((genre) => (
                <span
                  key={genre.id}
                  className="px-3 py-1 glass rounded-full font-roboto font-medium text-white"
                >
                  {genre.name}
                </span>
              ))
            ) : (
              <span className="px-3 font-roboto font-medium text-slate-400">
                No genre info
              </span>
            )}
          </div>
          <p className="mt-3 font-roboto text-slate-400">
            {movie?.release_date ? `${movie.release_date.slice(0, 4)}` : ""}
            {movie?.runtime ? ` • ${movie.runtime} min` : ""}
          </p>
          <p className="mt-4 text-slate-300 leading-relaxed max-w-2xl">
            {movie?.overview}
          </p>
          <div className="flex items-center gap-4 mt-5">
            <div>
              <h2 className="text-lg font-medium text-white">Rating</h2>
              <p className="text-gold font-bold">
                ⭐{" "}
                {movie?.vote_average != null
                  ? `${movie.vote_average.toFixed(1)}/10`
                  : "Not rated yet"}
              </p>
            </div>
            <p className="text-sm text-slate-400 mt-6">
              {movie?.vote_count != null
                ? `${movie.vote_count.toLocaleString()} Reviews`
                : ""}
            </p>
          </div>
          <div className="mt-5">
            <p className="text-sm font-medium text-white">Your rating</p>
            <div className="mt-1 flex flex-wrap items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  aria-label={`Rate ${star} out of 5`}
                  onClick={() => handleRate(star)}
                  className={`text-2xl ${
                    myRating >= star
                      ? "text-gold"
                      : "text-slate-600 hover:text-gold"
                  }`}
                >
                  ★
                </button>
              ))}
              <span className="ml-2 text-sm text-slate-400">
                {myRating > 0
                  ? `You rated it ${myRating}/5 — saved to your Diary`
                  : "Tap a star to log it in your Diary"}
              </span>
            </div>
          </div>
        </div>
        {movie && movie.backdrop_path && (
          <img
            src={`https://image.tmdb.org/t/p/w780/${movie.backdrop_path}`}
            alt={`Backdrop for ${movie.original_title}`}
            loading="lazy"
            className="rounded-2xl w-full lg:w-[420px] object-cover hidden lg:block"
          />
        )}
      </div>

      <div className="mt-10 flex flex-wrap gap-2">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 rounded-full text-sm font-medium border ${
              activeTab === tab.id
                ? "chip-active border-transparent"
                : "glass border-white/10 text-slate-300 hover:text-white"
            }`}
          >
            {tab.label}
            {tab.id === "cast" && cast.length > 0 ? ` (${cast.length})` : ""}
            {tab.id === "reviews" && reviews.length > 0
              ? ` (${reviews.length})`
              : ""}
          </button>
        ))}
      </div>

      <div className="mt-6">
        {activeTab === "overview" && (
          <div className="glass rounded-2xl p-6 max-w-3xl">
            <h2 className="text-xl font-bold text-white">Story</h2>
            <p className="mt-2 text-slate-300 leading-relaxed">
              {movie?.overview || "No overview available."}
            </p>
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-slate-400">Release date</p>
                <p className="text-white font-medium">
                  {movie?.release_date || "—"}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Runtime</p>
                <p className="text-white font-medium">
                  {movie?.runtime ? `${movie.runtime} min` : "—"}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Rating</p>
                <p className="text-white font-medium">
                  {movie?.vote_average != null
                    ? `${movie.vote_average.toFixed(1)} / 10`
                    : "—"}
                </p>
              </div>
              <div>
                <p className="text-slate-400">Vote count</p>
                <p className="text-white font-medium">
                  {movie?.vote_count != null
                    ? movie.vote_count.toLocaleString()
                    : "—"}
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "cast" && (
          <>
            {cast.length === 0 ? (
              <p className="text-slate-400">No cast information available.</p>
            ) : (
              <div className="flex flex-wrap gap-4">
                {cast.slice(0, 12).map((person) => (
                  <div key={person.id} className="w-[120px] text-center">
                    {person.profile_path ? (
                      <img
                        src={`https://image.tmdb.org/t/p/w185/${person.profile_path}`}
                        alt={person.name}
                        className="w-[120px] h-[150px] object-cover rounded-2xl"
                      />
                    ) : (
                      <div className="w-[120px] h-[150px] rounded-2xl glass flex items-center justify-center text-2xl font-bold text-slate-400">
                        {person.name.charAt(0)}
                      </div>
                    )}
                    <p className="mt-2 text-sm font-medium text-white">
                      {person.name}
                    </p>
                    <p className="text-xs text-slate-400">
                      {person.character}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "reviews" && (
          <>
            {reviews.length === 0 ? (
              <p className="text-slate-400">No reviews yet for this movie.</p>
            ) : (
              <div className="space-y-4 max-w-3xl">
                {reviews.slice(0, 5).map((review) => (
                  <article
                    key={review.id}
                    className="glass rounded-2xl p-5"
                  >
                    <p className="font-medium text-white">{review.author}</p>
                    <p className="text-xs text-slate-400">
                      {review.created_at
                        ? review.created_at.slice(0, 10)
                        : ""}
                    </p>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed whitespace-pre-wrap">
                      {review.content}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </>
        )}

        {activeTab === "trailer" && (
          <>
            {trailer ? (
              <div className="max-w-3xl">
                <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-black">
                  <iframe
                    className="absolute inset-0 w-full h-full"
                    src={`https://www.youtube.com/embed/${trailer.key}`}
                    title={trailer.name}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
                <p className="mt-2 text-slate-400 text-sm">{trailer.name}</p>
              </div>
            ) : (
              <p className="text-slate-400">No trailer available.</p>
            )}
          </>
        )}
      </div>

      {movieId && <Recommendations movieId={movieId} />}
    </main>
  );
};
export default Movie;
