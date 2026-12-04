# 🎬 MovieTracker, Frontend (React + TypeScript)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-State-764ABC?logo=redux&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB-API-01B4E4?logo=themoviedatabase&logoColor=white)

A movie app that uses the TMDB API. Browse movies, search any title, open a movie for cast, reviews and trailer, get picks, rate what you watch, and keep a watchlist and diary.

## What it does

- 🏠 Home. A featured trending movie, genre tabs, Top 10, "Picked for you", Popular, Trending, Top Rated and Upcoming
- 🎭 Genre tabs. Tap a genre pill on Home, and it loads that genre's most popular movies
- 🧭 Genres menu. A Genres dropdown in the navigation, and genre links in the footer. They open Discover with that genre picked
- 🔍 Discover. Filter by genre, year and sort (popularity, rating, newest, oldest), with Load more
- 🏆 Top Rated. A ranked list of the highest rated movies
- 🎞️ Upcoming. Movies coming soon to cinemas
- 🎥 Movie details. Genres, rating, vote count, runtime and release date, with tabs for Overview, Cast, Reviews and Trailer (YouTube)
- 💡 Recommendations. "Recommended for you" on each movie page, from TMDB
- 🤖 Picked for you. Picks from the Python model (TF-IDF and cosine similarity, from the movies in your watchlist). If the model server is not running, it uses genre picks from TMDB
- 📌 Watchlist. Saved in the browser (localStorage), with total saved, average rating and favourite genres. The navigation shows how many you saved
- 📖 Diary. Rate any movie 1 to 5 stars on its page. It is logged here with the date you watched it
- 🔎 Search. Search any movie, and open it from the results
- ⬆️ Extras. Back to top button, and a footer with genre links

## Design

The design uses glass cards on a dark background, with an aurora gradient behind them. The Top 10 row uses big outlined rank numbers. Movie rows scroll sideways, with arrow buttons.

## How to run it

You need Node.js and a free TMDB API key.

```bash
npm install
cp .env.example .env
# open .env and paste your TMDB API key
npm start
```

Open http://localhost:3000 in your browser.

Get a free TMDB API key at https://www.themoviedb.org/settings/api

### Python model (for "Picked for you")

```bash
cd ../python-recommender
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python app.py
```

The model server runs on http://localhost:5000. The React app calls it first for "Picked for you". If it is not running, it uses TMDB genre picks. See `../python-recommender/README.md` for how the model works.

## Performance

- Pages are code split with `React.lazy`, so the first load is small
- Images load lazily, and use small poster sizes in lists, and large ones only for hero and backdrops

## Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production, in the `build` folder
- `npm test` - Runs the test runner

## Notes

- Never share your `.env` file. It holds your private TMDB API key. It is in `.gitignore`. Do not pack it in a zip or rar. Share `.env.example` instead.
- Do not pack `node_modules` or `build` in an archive. They are in `.gitignore`. You can rebuild them with `npm install` and `npm run build`.
- Node 18 and up: this project uses Create React App 5. If the build fails with an OpenSSL error on a newer Node version, run it with `NODE_OPTIONS=--openssl-legacy-provider npm start` (or `npm run build`).

## Project structure

- `src/pages/home` - Hero, genre tabs, Top 10, picks, popular, trending, top rated, upcoming
- `src/pages/discover` - Genre, year and sort filters. You can link to it, like `/discover?genre=28`
- `src/pages/toprated`, `src/pages/upcoming` - Ranked and upcoming lists
- `src/pages/movie` - Details with Overview, Cast, Reviews and Trailer tabs, star rating and recommendations
- `src/pages/search`, `src/pages/watchlist`, `src/pages/diary` - Search, saved movies and watched log
- `src/components/hero`, `src/components/foryou`, `src/components/genretabs`, `src/components/top10`, `src/components/row` - Hero banner, picks, genre tabs, Top 10 row and scrollable rows
- `src/components/moviecard` - Poster card with rating badge, genre names and quick actions
- `src/components/navbar`, `src/components/footer`, `src/components/backtotop` - Navigation with watchlist count and Genres menu, footer, back to top button
- `src/store/slice` - Redux Toolkit slices, one per TMDB endpoint
- `src/utils/watchlist.ts`, `src/utils/watched.ts`, `src/utils/genres.ts` - Watchlist, diary and genre helpers (localStorage)
- `../python-recommender/` - The model: `recommender.py` (TF-IDF and cosine similarity), `app.py` (Flask API on port 5000), `fetch_data.py` (builds `data/movies.csv` from TMDB), `requirements.txt`

## Data

This product uses the TMDB API but is not endorsed or certified by TMDB.
