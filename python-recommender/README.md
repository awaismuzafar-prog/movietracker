# MovieTracker ML Recommender (Python)

The machine-learning brain of the MovieTracker app. A **content-based
recommender** built with Python, Pandas and scikit-learn. It powers the
"Picked for you" row on the home page.

## How it works

1. **Dataset** — `data/movies.csv`, collected from the TMDB API
   (`fetch_data.py`): popular + top rated movies with title, genres,
   plot overview, rating and vote count.
2. **Features** — each movie becomes a text document: its genres
   (repeated 3x so a shared genre counts more) + its plot overview.
3. **TF-IDF** — scikit-learn turns those documents into numbers. Rare,
   distinctive words (e.g. "heist", "dystopia") weigh more than common
   ones (e.g. "man", "world").
4. **Cosine similarity** — measures how alike every pair of movies is
   (0 = nothing in common, 1 = identical).
5. **Recommend** — take the movies in the user's watchlist, add up their
   similarity scores, and return the highest-scoring movies they have
   not saved yet, with a similarity score for each.

## Run it

```bash
cd python-recommender
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux
pip install -r requirements.txt
python app.py
```

Open http://localhost:5000/health — it should say `{"status": "ok"}`.

To refresh the dataset (it reads the TMDB key from the React app's
`.env` file):

```bash
python fetch_data.py
```

## API

- `GET /health` → `{"status": "ok", "movies": 500}`
- `GET /recommend?movie_ids=27205,157336&limit=10` → the 10 movies most
  similar to Inception (27205) and Interstellar (157336), each with a
  `score` from 0 to 1.

The React app calls this API first for "Picked for you". If the Python
server is not running, the app falls back to genre-based picks from TMDB,
so the site still works without it.
