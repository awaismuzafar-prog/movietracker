import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Footer from "./components/footer/Footer";
import BackToTop from "./components/backtotop/BackToTop";

const Discover = lazy(() => import("./pages/discover/Discover"));
const TopRated = lazy(() => import("./pages/toprated/TopRated"));
const Upcoming = lazy(() => import("./pages/upcoming/Upcoming"));
const Movie = lazy(() => import("./pages/movie/Movie"));
const Search = lazy(() => import("./pages/search/Search"));
const Watchlist = lazy(() => import("./pages/watchlist/Watchlist"));
const Diary = lazy(() => import("./pages/diary/Diary"));

function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col relative">
        {/* Aurora background glow */}
        <div
          className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
          aria-hidden="true"
        >
          <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-violet-600/25 blur-[120px] animate-floaty" />
          <div className="absolute top-1/3 -right-32 w-[420px] h-[420px] rounded-full bg-brand/20 blur-[120px] animate-floaty" />
          <div className="absolute bottom-0 left-1/3 w-[380px] h-[380px] rounded-full bg-cyan-500/15 blur-[120px] animate-floaty" />
        </div>
        <Navbar />
        <div className="flex-1">
          <Suspense
            fallback={
              <div className="max-w-7xl mx-auto px-4 pt-10 text-slate-400">
                Loading…
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/top-rated" element={<TopRated />} />
              <Route path="/upcoming" element={<Upcoming />} />
              <Route path="/movie/:movieId" element={<Movie />} />
              <Route path="/search/:query" element={<Search />} />
              <Route path="/watchlist" element={<Watchlist />} />
              <Route path="/diary" element={<Diary />} />
            </Routes>
          </Suspense>
        </div>
        <Footer />
        <BackToTop />
      </div>
    </Router>
  );
}
export default App;
