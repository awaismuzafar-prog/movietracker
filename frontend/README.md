# 🎬 MovieTracker, Frontend (React + TypeScript)

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)
![Redux](https://img.shields.io/badge/Redux_Toolkit-State-764ABC?logo=redux&logoColor=white)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?logo=tailwindcss&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB-API-01B4E4?logo=themoviedatabase&logoColor=white)

A movie discovery web app that helps you find movies using the TMDB API. Browse trending, popular, top rated and upcoming movies, search any title, open a movie to see its cast, reviews and trailer, get recommendations, rate what you watch, and keep your own watchlist and diary.

## ✨ Features

- 🏠 **Home** - Featured trending movie (hero banner with glass info card), genre tabs, Netflix style Top 10, personalised "Picked for you" row, Popular, Trending, Top Rated and Upcoming
- 🎭 **Genre tabs** - One tap genre pills on Home (Action, Comedy, Drama, Horror, Sci-Fi) that load that genre's most popular movies
- 🧭 **Genres menu** - A Genres dropdown in the navigation, and genre links in the footer, all opening Discover pre-filtered to that genre
- 🔍 **Discover** - Filter by genre, year and sorting (popularity, rating, newest, oldest), with Load more
- 🏆 **Top Rated** - Ranked list of the highest rated movies of all time
- 🎞️ **Upcoming** - Movies coming soon to cinemas
- 🎥 **Movie details** - Real genres, rating, vote count, runtime and release date, with glass tabs: Overview, Cast, Reviews, Trailer (YouTube)
- 💡 **Recommendations** - "Recommended for you" on every movie page (TMDB recommendations)
- 🤖 **Picked for you** - Powered by your own machine learning model (Python, TF-IDF + cosine similarity over the movies in your watchlist). If the ML server is not running, it falls back to genre based picks from TMDB
- 📌 **Watchlist** - Saved in the browser (localStorage), with stats: total saved, average rating and favourite genres. The navigation shows a live badge with the number saved
- 📖 **Diary** - Rate any movie 1 to 5 stars on its page and it is logged here with the date you watched it (Letterboxd style)
- 🔎 **Search** - Search any movie, results open the movie page
- ⬆️ **Extras** - Back to top button, rich footer with genre links

## 💎 Design

Modern glassmorphism design inspired by Netflix, IMDb, Letterboxd and TMDB: frosted glass navigation and cards over an aurora gradient background, gradient call to action buttons, glass filter chips, Netflix style Top 10 row with big outlined rank numbers, horizontal scrolling movie rows with arrow buttons, skeleton loading shimmer, and smooth fade in animations.

## 🚀 Run it

You need Node.js and a free TMDB API key.

```bash
npm install
cp .env.example .env
# open .env and paste your TMDB API key
npm start
```

✅ Open http://localhost:3000 to view it in the browser.

Get a free TMDB API key at https://www.themoviedb.org/settings/api

### 🤖 Machine learning (powers "Picked for you")

```bash
cd ../python-recommender
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python app.py
```

The ML server runs on http://localhost:5000. The React app calls it first for "Picked for you" and falls back to TMDB genre picks if it is not running. See `../python-recommender/README.md` for how the model works (content based filtering, TF-IDF + cosine similarity, 316 movie dataset from TMDB).

## ⚡ Performance

- Pages are code split with `React.lazy` so the first load is small
- Images load lazily (`loading="lazy"`) and use small poster sizes in lists (`w200`) and large ones only for hero and backdrops
- No unused assets, no console.log statements

## 📜 Available scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production into the `build` folder
- `npm test` - Launches the test runner

## 📝 Notes

- **Never share your `.env` file.** It holds your private TMDB API key. It is already in `.gitignore`, so do not pack it into a zip or rar either. Share `.env.example` instead.
- **Do not pack `node_modules` or `build` into an archive.** They are already in `.gitignore` and can be rebuilt with `npm install` and `npm run build`.
- **Node 18+:** This project uses Create React App 5. If the build fails with an OpenSSL error on a newer Node version, run it with `NODE_OPTIONS=--openssl-legacy-provider npm start` (or `npm run build`).

## 🗂️ Project structure

- `src/pages/home` - Hero, genre tabs, Top 10, personalised picks, popular, trending, top rated, upcoming
- `src/pages/discover` - Genre, year and sort filters (deep linkable: `/discover?genre=28`)
- `src/pages/toprated`, `src/pages/upcoming` - Ranked and upcoming lists
- `src/pages/movie` - Details with Overview, Cast, Reviews and Trailer tabs, star rating and recommendations
- `src/pages/search`, `src/pages/watchlist`, `src/pages/diary` - Search, saved movies and watched log
- `src/components/hero`, `src/components/foryou`, `src/components/genretabs`, `src/components/top10`, `src/components/row` - Hero banner, personalised picks, genre tabs, Top 10 row and scrollable rows
- `src/components/moviecard` - Reusable glass poster card with rating badge, genre names and quick actions
- `src/components/navbar`, `src/components/footer`, `src/components/backtotop` - Glass navigation with watchlist badge and Genres menu, rich footer, back to top button
- `src/store/slice` - Redux Toolkit slices (one per TMDB endpoint)
- `src/utils/watchlist.ts`, `src/utils/watched.ts`, `src/utils/genres.ts` - Watchlist, diary and genre helpers (localStorage)
- `../python-recommender/` - The ML model: `recommender.py` (TF-IDF + cosine similarity), `app.py` (Flask API on port 5000), `fetch_data.py` (builds `data/movies.csv` from TMDB), `requirements.txt`

## 🎥 Data

This product uses the TMDB API but is not endorsed or certified by TMDB.
