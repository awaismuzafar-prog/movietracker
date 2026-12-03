import Hero from "../../components/hero/Hero";
import GenreTabs from "../../components/genretabs/GenreTabs";
import Top10Row from "../../components/top10/Top10Row";
import ForYou from "../../components/foryou/ForYou";
import PopularMovies from "../../components/popularmovies/PopularMovies";
import TrendingMovie from "../../components/trendingmovie/TrendingMovies";
import ReleaseMovie from "../../components/releasemovie/ReleaseMovie";
import TopRatedRow from "../../components/toprated/TopRatedRow";

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-4 pt-6">
      <Hero />
      <GenreTabs />
      <Top10Row />
      <ForYou />

      <section className="mb-12">
        <h2 className="text-2xl font-bold text-white">Popular Movies</h2>
        <p className="text-slate-400 text-sm mt-1">
          The most popular movies right now
        </p>
        <div className="mt-4">
          <PopularMovies />
        </div>
      </section>

      <TrendingMovie />
      <TopRatedRow />

      <section className="mb-10">
        <h2 className="text-2xl font-bold text-white">Upcoming Releases</h2>
        <div className="mt-4">
          <ReleaseMovie />
        </div>
      </section>
    </main>
  );
}
