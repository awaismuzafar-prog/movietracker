import { Link } from "react-router-dom";

const FOOTER_GENRES = [
  { id: 28, name: "Action" },
  { id: 35, name: "Comedy" },
  { id: 18, name: "Drama" },
  { id: 27, name: "Horror" },
  { id: 878, name: "Sci-Fi" },
  { id: 10749, name: "Romance" },
  { id: 53, name: "Thriller" },
  { id: 16, name: "Animation" },
  { id: 80, name: "Crime" },
  { id: 12, name: "Adventure" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-black/30 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-sm">
        <div className="col-span-2 md:col-span-1">
          <p className="font-black text-white text-lg">
            🎬 Movie
            <span className="bg-gradient-to-r from-brand to-orange-400 bg-clip-text text-transparent">
              Tracker
            </span>
          </p>
          <p className="mt-3 text-slate-400 leading-relaxed">
            Discover trending, popular and upcoming movies, get
            recommendations picked for you, rate what you watch and keep
            your watchlist in one place.
          </p>
        </div>
        <div>
          <p className="font-bold text-white">Browse</p>
          <ul className="mt-3 space-y-2 text-slate-400">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/discover" className="hover:text-white">
                Discover
              </Link>
            </li>
            <li>
              <Link to="/top-rated" className="hover:text-white">
                Top Rated
              </Link>
            </li>
            <li>
              <Link to="/upcoming" className="hover:text-white">
                Upcoming
              </Link>
            </li>
            <li>
              <Link to="/diary" className="hover:text-white">
                My Diary
              </Link>
            </li>
            <li>
              <Link to="/watchlist" className="hover:text-white">
                Watchlist
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">Top Genres</p>
          <ul className="mt-3 space-y-2 text-slate-400">
            {FOOTER_GENRES.slice(0, 5).map((genre) => (
              <li key={genre.id}>
                <Link
                  to={`/discover?genre=${genre.id}`}
                  className="hover:text-white"
                >
                  {genre.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-bold text-white">More Genres</p>
          <ul className="mt-3 space-y-2 text-slate-400">
            {FOOTER_GENRES.slice(5).map((genre) => (
              <li key={genre.id}>
                <Link
                  to={`/discover?genre=${genre.id}`}
                  className="hover:text-white"
                >
                  {genre.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-5 flex flex-wrap gap-2 justify-between text-xs text-slate-500">
          <p>© 2026 MovieTracker • A final-year project by Awais Muzafar</p>
          <p>
            Data: themoviedb.org • This product uses the TMDB API but is not
            endorsed or certified by TMDB.
          </p>
        </div>
      </div>
    </footer>
  );
}
