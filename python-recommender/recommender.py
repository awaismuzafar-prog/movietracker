"""Content-based movie recommender: TF-IDF over genres + plot, cosine similarity.

How it works (thesis summary):
1. Each movie becomes a text document: its genres + its plot overview.
   Genres are repeated 3x so sharing a genre counts more than sharing a word.
2. TF-IDF turns those documents into numbers (rare, distinctive words weigh more).
3. Cosine similarity measures how alike every pair of movies is (0 = nothing
   in common, 1 = identical).
4. To recommend: take the movies the user liked, add up their similarity
   scores, and return the highest-scoring movies they have not seen yet.
"""
import os

import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

HERE = os.path.dirname(os.path.abspath(__file__))
DATA = os.path.join(HERE, "data", "movies.csv")


class Recommender:
    def __init__(self, csv_path=DATA):
        self.movies = pd.read_csv(csv_path)
        # Drop barely-voted movies so recommendations are recognisable films.
        self.movies = self.movies[self.movies["vote_count"] >= 300].reset_index(
            drop=True
        )
        self.movies["genres"] = self.movies["genres"].fillna("")
        self.movies["overview"] = self.movies["overview"].fillna("")
        # Genres count 6x so a shared genre matters more than a shared word.
        genre_text = (
            self.movies["genres"].str.replace("|", " ", regex=False) + " "
        ) * 6
        text = genre_text + self.movies["overview"]
        self.vectorizer = TfidfVectorizer(stop_words="english", max_features=5000)
        tfidf = self.vectorizer.fit_transform(text)
        self.similarity = cosine_similarity(tfidf)
        self.index = {int(mid): i for i, mid in enumerate(self.movies["id"])}

    def recommend(self, movie_ids, limit=10):
        liked = [mid for mid in movie_ids if mid in self.index]
        if not liked:
            return []
        scores = self.similarity[[self.index[mid] for mid in liked]].sum(axis=0)
        order = scores.argsort()[::-1]
        out = []
        for i in order:
            mid = int(self.movies.iloc[i]["id"])
            if mid in liked:
                continue
            row = self.movies.iloc[i]
            out.append(
                {
                    "id": mid,
                    "title": row["title"],
                    "poster_path": row["poster_path"]
                    if isinstance(row["poster_path"], str)
                    else "",
                    "vote_average": float(row["vote_average"]),
                    "vote_count": int(row["vote_count"]),
                    "release_date": row["release_date"]
                    if isinstance(row["release_date"], str)
                    else "",
                    "overview": row["overview"],
                    "genres": row["genres"].split("|") if row["genres"] else [],
                    "score": round(float(scores[i]), 3),
                }
            )
            if len(out) >= limit:
                break
        return out
