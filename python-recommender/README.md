# 🤖 MovieTracker Recommender (Python)

The Python part of the MovieTracker app.

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-API-000000?logo=flask&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-ML-F7931E?logo=scikitlearn&logoColor=white)
![Pandas](https://img.shields.io/badge/Pandas-Data-150458?logo=pandas&logoColor=white)

A content based recommender, built with Python, Pandas and scikit-learn. It powers the "Picked for you" row on the home page, from the movies in your watchlist.

## How it works

1. 📥 Dataset. `data/movies.csv`, from the TMDB API (`fetch_data.py`). Popular and top rated movies, with title, genres, plot, rating and vote count. Only movies with 300 votes or more are kept. That leaves 316 movies
2. 📝 Features. Each movie becomes words. Its genres, repeated 6 times so a shared genre counts more, plus its plot
3. 🔢 TF-IDF. scikit-learn turns the words into numbers. Rare words (for example "heist", "dystopia") count more than common ones (for example "man", "world")
4. 📐 Cosine similarity. It measures how alike two movies are. 0 means nothing in common, 1 means identical
5. 🎯 Recommend. Take the movies in your watchlist, add up their scores, and give back the top movies you have not saved yet, each with a score

Example: Inception gives The Matrix as the top pick, with a score of 0.454.

## How to run it

```bash
cd python-recommender
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux
pip install -r requirements.txt
python app.py
```

Open http://localhost:5000/health. It should say `{"status": "ok", "movies": 316}`

To refresh the dataset (it reads the TMDB key from the React app's `.env` file, in `../frontend/.env`):

```bash
python fetch_data.py
```

## API

- `GET /health` gives `{"status": "ok", "movies": 316}`
- `GET /recommend?movie_ids=27205,157336&limit=10` gives the 10 movies most like Inception (27205) and Interstellar (157336), each with a score from 0 to 1

The React app calls this API first for "Picked for you". If the Python server is not running, the app uses genre picks from TMDB, so the site still works without it.
