# 🤖 MovieTracker ML Recommender (Python)

The machine learning brain of the MovieTracker app.

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-API-000000?logo=flask&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-ML-F7931E?logo=scikitlearn&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-Data-150458?logo=pandas&logoColor=white)

A **content based recommender** built with Python, Pandas and scikit-learn. It powers the **"Picked for you"** row on the home page, based on the movies in your watchlist.

## 🧠 How it works

1. 📥 **Dataset** - `data/movies.csv`, collected from the TMDB API (`fetch_data.py`): popular and top rated movies with title, genres, plot overview, rating and vote count. At load, only movies with 300 votes or more are kept, which leaves **316 movies**
2. 📝 **Features** - Each movie becomes a text document: its genres, repeated **6 times** so a shared genre counts more, plus its plot overview
3. 🔢 **TF-IDF** - scikit-learn turns those documents into numbers. Rare, distinctive words (for example "heist", "dystopia") weigh more than common ones (for example "man", "world")
4. 📐 **Cosine similarity** - Measures how alike every pair of movies is (0 means nothing in common, 1 means identical)
5. 🎯 **Recommend** - Take the movies in your watchlist, add up their similarity scores, and return the highest scoring movies you have not saved yet, with a similarity score for each

**Example:** Inception gives The Matrix as the top pick, with a score of 0.454.

## 🚀 Run it

```bash
cd python-recommender
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux
pip install -r requirements.txt
python app.py
```

✅ Open http://localhost:5000/health, it should say `{"status": "ok", "movies": 316}`

To refresh the dataset (it reads the TMDB key from the React app's `.env` file, in `../frontend/.env`):

```bash
python fetch_data.py
```

## 🔧 API

- `GET /health` → `{"status": "ok", "movies": 316}`
- `GET /recommend?movie_ids=27205,157336&limit=10` → The 10 movies most similar to Inception (27205) and Interstellar (157336), each with a `score` from 0 to 1

The React app calls this API first for "Picked for you". If the Python server is not running, the app falls back to genre based picks from TMDB, so the site still works without it.
