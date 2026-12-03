import React, { useEffect, useState, FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { getWatchlist } from "../../utils/watchlist";
import { GENRE_LIST } from "../../utils/genres";

export default function Navbar() {
  const [searchQuery, setSearchQuery] = useState("");
  const [watchCount, setWatchCount] = useState(0);
  const [genresOpen, setGenresOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const update = () => setWatchCount(getWatchlist().length);
    update();
    window.addEventListener("watchlist-changed", update);
    return () => window.removeEventListener("watchlist-changed", update);
  }, [location.pathname]);

  const handleSearch = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search/${searchQuery.trim()}`);
    }
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `whitespace-nowrap px-1 py-1 text-sm font-medium ${
      isActive
        ? "text-white border-b-2 border-brand"
        : "text-slate-300 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 glass-strong">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center gap-4 h-16">
          <Link
            to="/"
            className="text-xl font-black text-white shrink-0 tracking-tight"
          >
            🎬 Movie
            <span className="bg-gradient-to-r from-brand to-orange-400 bg-clip-text text-transparent">
              Tracker
            </span>
          </Link>
          <form onSubmit={handleSearch} className="ml-auto">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="🔍 Search movies..."
              className="w-44 sm:w-72 h-10 glass rounded-full px-4 text-sm text-white placeholder-slate-400 outline-none focus:border-white/30"
            />
          </form>
        </div>
        <nav className="flex items-center gap-5 pb-3 overflow-x-auto">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/discover" className={linkClass}>
            Discover
          </NavLink>
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setGenresOpen((open) => !open)}
              className="whitespace-nowrap px-1 py-1 text-sm font-medium text-slate-300 hover:text-white"
            >
              Genres {genresOpen ? "▴" : "▾"}
            </button>
            {genresOpen && (
              <div className="absolute left-0 top-9 z-50 glass rounded-2xl p-3 w-72 shadow-2xl">
                <div className="grid grid-cols-2 gap-1">
                  {GENRE_LIST.map((genre) => (
                    <Link
                      key={genre.id}
                      to={`/discover?genre=${genre.id}`}
                      onClick={() => setGenresOpen(false)}
                      className="px-3 py-2 rounded-xl text-sm text-slate-200 hover:bg-white/10 hover:text-white"
                    >
                      {genre.name}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
          <NavLink to="/top-rated" className={linkClass}>
            Top Rated
          </NavLink>
          <NavLink to="/upcoming" className={linkClass}>
            Upcoming
          </NavLink>
          <NavLink to="/diary" className={linkClass}>
            Diary
          </NavLink>
          <NavLink to="/watchlist" className={linkClass}>
            <span className="relative inline-block">
              Watchlist
              {watchCount > 0 && (
                <span className="absolute -top-2 -right-4 bg-brand text-white text-[10px] font-bold rounded-full px-1.5 py-0.5">
                  {watchCount}
                </span>
              )}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
