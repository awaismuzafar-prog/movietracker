<div align="center">

# 🎬 MovieTracker

**Find your next favourite movie, with picks made by your own machine learning model.**

![React](https://img.shields.io/badge/React-18-61DAFB?logo=react&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-4.9-3178C6?logo=typescript&logoColor=white)
![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![Flask](https://img.shields.io/badge/Flask-API-000000?logo=flask&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-ML-F7931E?logo=scikitlearn&logoColor=white)
![TMDB](https://img.shields.io/badge/TMDB-API-01B4E4?logo=themoviedatabase&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

Browse movies, save a watchlist, keep a diary, and get personal picks from a real recommender.

[✨ Features](#-features) • [🧠 How the ML works](#-how-the-ml-recommender-works) • [🚀 Run it in 5 minutes](#-run-it-in-5-minutes) • [🗂️ Project structure](#️-project-structure)

</div>

---

## ✨ Features

| | What it does |
|---|---|
| 🎥 **Discover** | Trending, popular, top rated and upcoming movies, with genre tabs and filters |
| 🔍 **Search** | Search any title, open it for cast, reviews, runtime and trailer |
| 🤖 **Picked for you** | Personal picks from your own Python ML model, based on your watchlist |
| 📌 **Watchlist** | Save movies, see your total saved, average rating and favourite genres |
| 📖 **Diary** | Rate any movie 1 to 5 stars, it is logged with the date you watched it |
| 🏆 **Top 10** | Netflix style Top 10 row, with big rank numbers |
| 💎 **Glass design** | Frosted glass cards, aurora background, smooth animations |

If the ML server is not running, the app still works. It falls back to genre based picks from TMDB.

---

## 🧠 How the ML recommender works

No black box. It is content based filtering, in 5 simple steps.

1. 📥 **Collect** - 415 popular and top rated movies from TMDB, saved in `python-recommender/data/movies.csv`
2. 🧹 **Clean** - Keep only movies with 300 votes or more, so picks are films people know. That leaves **316 movies**
3. 📝 **Turn movies into words** - Each movie becomes a text document: its genres, repeated 6 times so a shared genre counts more, plus its plot overview
4. 🔢 **TF-IDF** - scikit-learn turns those words into numbers. Rare, distinctive words like "heist" or "dystopia" weigh more than common words like "man" or "world"
5. 📐 **Cosine similarity** - Measures how alike every pair of movies is, from 0 (nothing in common) to 1 (identical). Your watchlist movies vote together, and the top scoring movies you have not saved yet win

**Example**

| You liked | Top pick | Score |
|---|---|---|
| Inception | The Matrix | 0.454 |
| Interstellar | Superman | 0.523 |

Try it yourself: `GET /recommend?movie_ids=27205,157336&limit=10`

---

## 🗂️ Project structure

```
movietracker/
├── README.md                  # You are here
├── .gitignore
├── frontend/                  # 🎨 React + TypeScript website
│   ├── src/pages/             # Home, Discover, Movie, Search, Watchlist, Diary
│   ├── src/components/        # Hero, MovieCard, Top 10, genre tabs, rows
│   ├── src/store/             # Redux Toolkit, one slice per TMDB endpoint
│   └── src/utils/             # Watchlist, diary and genre helpers
└── python-recommender/        # 🤖 Python ML brain
    ├── app.py                 # Flask API, http://localhost:5000
    ├── recommender.py         # TF-IDF + cosine similarity
    ├── fetch_data.py          # Builds data/movies.csv from TMDB
    ├── data/movies.csv        # 415 movies from TMDB
    └── requirements.txt
```

---

## 🚀 Run it in 5 minutes

You need only 3 things: **Node.js**, **Python 3**, and a **free TMDB API key**.

### Step 1. Get your free TMDB key 🔑

1. Go to https://www.themoviedb.org/settings/api
2. Create a free account and copy your API key (v3 auth)

### Step 2. Add the key to the app 🔐

```bash
cd frontend
cp .env.example .env
```

Open `.env` and paste your key after `REACT_APP_API_KEY=`

> ⚠️ Never share your real `.env` file. It is already in `.gitignore`.

### Step 3. Start the ML recommender 🤖

Open a terminal:

```bash
cd python-recommender
python -m venv venv
venv\Scripts\activate        # Windows
# source venv/bin/activate   # macOS / Linux
pip install -r requirements.txt
python app.py
```

✅ Check it works: open http://localhost:5000/health in your browser. It should say `{"status": "ok", "movies": 316}`

### Step 4. Start the website 🎬

Open a **second** terminal:

```bash
cd frontend
npm install
npm start
```

✅ Open http://localhost:3000 and you are in. Save a few movies to your watchlist, then look at the **"Picked for you"** row on Home. That row is powered by your ML model.

### 🔁 Run it again next time

```bash
# Terminal 1
cd python-recommender
python app.py

# Terminal 2
cd frontend
npm start
```

That is it. No database, no extra setup.

### 🔄 Refresh the movie data (optional)

```bash
cd python-recommender
python fetch_data.py
```

It reads the TMDB key from `frontend/.env` and rebuilds `data/movies.csv`.

---

## 🔧 API

| Endpoint | What it returns |
|---|---|
| `GET /health` | `{"status": "ok", "movies": 316}` |
| `GET /recommend?movie_ids=27205,157336&limit=10` | The 10 movies most similar to Inception and Interstellar, each with a `score` from 0 to 1 |

---

## 🛠️ Tech stack

| Part | Tech |
|---|---|
| 🎨 Frontend | React 18, TypeScript, Redux Toolkit, Tailwind CSS |
| 🤖 Recommender | Python, Flask, Pandas, scikit-learn, TF-IDF, cosine similarity |
| 🎥 Data | TMDB API |
| 💾 Storage | Browser localStorage for watchlist and diary, CSV for the movie dataset |

---

## 👤 Author

Built by **Awais Muzafar**, Computer Science graduate, Beijing Institute of Graphic Communication.

- 💼 LinkedIn: https://www.linkedin.com/in/awais-muzafar/
- 🐙 GitHub: https://github.com/awaismuzafar-prog

---

> 🎥 This product uses the TMDB API but is not endorsed or certified by TMDB.
