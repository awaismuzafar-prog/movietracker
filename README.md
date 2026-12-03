# MovieTracker

A movie discovery web app with a watchlist, a diary, and a machine learning recommender built by Awais Muzafar.

The frontend is React and TypeScript. The recommender is Python, with Pandas and scikit-learn. It is content based, using TF-IDF over genres and plot overviews, with cosine similarity. It powers the "Picked for you" row from the movies in your watchlist. If the Python server is not running, the app falls back to genre based picks from TMDB.

## What is in here

- `frontend/` — React and TypeScript app. Browse trending, popular, top rated and upcoming movies, search, open a movie for cast, reviews and trailer, keep a watchlist and a diary with 1 to 5 star ratings.
- `python-recommender/` — Flask API on http://localhost:5000. `GET /health` and `GET /recommend?movie_ids=27205,157336&limit=10`. The dataset is `python-recommender/data/movies.csv`, collected from TMDB. At load it keeps movies with 300 votes or more, which leaves 316 movies. Genres count 6 times so a shared genre matters more than a shared word. For example, Inception gives The Matrix as the top pick.

## Run it

You need Node.js, Python 3, and a free TMDB API key.

1. Get a key at https://www.themoviedb.org/settings/api
2. In `frontend/`, copy `.env.example` to `.env` and paste your key there. Never share your real `.env` file.
3. Start the recommender first:

```bash
cd python-recommender
python -m venv venv
venv/Scripts/activate        # Windows
# source venv/bin/activate   # macOS / Linux
pip install -r requirements.txt
python app.py
```

Check http://localhost:5000/health, it should say ok.

4. In a second terminal, start the website:

```bash
cd frontend
npm install
npm start
```

To refresh the movie dataset, run `python fetch_data.py` in `python-recommender/`. It reads the TMDB key from `frontend/.env`.

## Tech

React, TypeScript, Redux Toolkit, Tailwind CSS, TMDB API, Python, Flask, Pandas, scikit-learn, TF-IDF, cosine similarity.
