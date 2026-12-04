<div align="center">

# 🎬 MovieTracker

A movie app with a watchlist, a diary, and a Python recommender.

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-API-000000?logo=flask&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-ML-F7931E?logo=scikitlearn&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB-API-01B4E4?logo=themoviedatabase&logoColor=white)

</div>

## What it does

- 🎥 Browse trending, popular, top rated and upcoming movies
- 🔍 Search any title, and open it for cast, reviews and trailer
- 🤖 Get picks in "Picked for you", from your watchlist, using the Python model
- 📌 Save movies to a watchlist, with your total saved and average rating
- 📖 Rate movies 1 to 5 stars, and keep a diary of what you watched
- 🏆 See a Top 10 row on the home page

If the Python server is not running, the app still works. It uses genre picks from TMDB instead.

## How the recommender works

It is content based filtering. It works in 5 steps.

1. 📥 Get 415 popular and top rated movies from TMDB. They are in `python-recommender/data/movies.csv`
2. 🧹 Keep only movies with 300 votes or more. That leaves 316 movies
3. 📝 Make each movie into words. Its genres, repeated 6 times, plus its plot. Genres count 6 times so a shared genre counts more
4. 🔢 Use TF-IDF. It turns the words into numbers. Rare words like "heist" count more than common words like "man"
5. 📐 Use cosine similarity. It measures how alike two movies are, from 0 to 1. Your watchlist movies vote together. The top movies you have not saved yet win

Example: Inception gives The Matrix as the top pick, with a score of 0.454.

## Project structure

```
movietracker/
├── README.md
├── .gitignore
├── frontend/                  # React and TypeScript website
│   ├── src/pages/             # Home, Discover, Movie, Search, Watchlist, Diary
│   ├── src/components/        # Hero, MovieCard, Top 10, genre tabs, rows
│   ├── src/store/             # Redux Toolkit, one slice per TMDB endpoint
│   └── src/utils/             # Watchlist, diary and genre helpers
└── python-recommender/        # Python recommender
    ├── app.py                 # Flask API, http://localhost:5000
    ├── recommender.py         # TF-IDF and cosine similarity
    ├── fetch_data.py          # Builds data/movies.csv from TMDB
    ├── data/movies.csv        # 415 movies from TMDB
    └── requirements.txt
```

## How to run it

You need Node.js, Python 3, and a free TMDB API key.

### Step 1. Get a TMDB key

Go to https://www.themoviedb.org/settings/api and copy your key.

### Step 2. Add the key

```bash
cd frontend
cp .env.example .env
```

Open `.env` and paste your key after `REACT_APP_API_KEY=`

Never share your real `.env` file. It is in `.gitignore`.

### Step 3. Start the recommender

Open a terminal:

```bash
cd python-recommender
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux
pip install -r requirements.txt
python app.py
```

Check it works. Open http://localhost:5000/health. It should say `{"status": "ok", "movies": 316}`

### Step 4. Start the website

Open a second terminal:

```bash
cd frontend
npm install
npm start
```

Open http://localhost:3000. Save a few movies to your watchlist. Then look at "Picked for you" on Home.

To run it again, just do Step 3 and Step 4.

To refresh the movie data, run `python fetch_data.py` in `python-recommender/`. It reads the key from `frontend/.env`.

## API

- `GET /health` gives `{"status": "ok", "movies": 316}`
- `GET /recommend?movie_ids=27205,157336&limit=10` gives the 10 movies most like Inception and Interstellar, each with a score from 0 to 1

## Tech used

- Frontend: React 18, TypeScript, Redux Toolkit, Tailwind CSS
- Recommender: Python, Flask, Pandas, scikit-learn, TF-IDF, cosine similarity
- Data: TMDB API
- Storage: browser localStorage for watchlist and diary, CSV for the movie data

## Author

Awais Muzafar. Computer Science graduate, Beijing Institute of Graphic Communication.

- LinkedIn: https://www.linkedin.com/in/awais-muzafar/
- GitHub: https://github.com/awaismuzafar-prog

This product uses the TMDB API but is not endorsed or certified by TMDB.
