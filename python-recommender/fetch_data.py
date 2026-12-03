"""Fetch the movie dataset from TMDB and save it as data/movies.csv.

Run once (or again to refresh the data). Reads the TMDB API key from the
React app's .env file — the key is never printed or stored here.
"""
import csv
import os
import time

import requests

HERE = os.path.dirname(os.path.abspath(__file__))
REACT_ENV = os.path.join(HERE, "..", "frontend", ".env")
API = "https://api.themoviedb.org/3"


def load_key():
    with open(REACT_ENV) as f:
        for line in f:
            line = line.strip()
            if line.startswith("REACT_APP_API_KEY="):
                return line.split("=", 1)[1].strip()
    raise SystemExit("TMDB key not found in the React .env file")


def main():
    key = load_key()
    genres = requests.get(
        f"{API}/genre/movie/list", params={"api_key": key}, timeout=20
    ).json()["genres"]
    genre_map = {g["id"]: g["name"] for g in genres}

    seen = {}
    for endpoint, pages in [("popular", 15), ("top_rated", 10)]:
        for page in range(1, pages + 1):
            resp = requests.get(
                f"{API}/movie/{endpoint}",
                params={"api_key": key, "page": page},
                timeout=20,
            )
            resp.raise_for_status()
            for m in resp.json()["results"]:
                if m["id"] in seen or not m.get("overview"):
                    continue
                seen[m["id"]] = {
                    "id": m["id"],
                    "title": m["title"],
                    "genres": "|".join(
                        genre_map.get(g, "") for g in m.get("genre_ids", [])
                    ),
                    "overview": m["overview"].replace("\n", " "),
                    "vote_average": m["vote_average"],
                    "vote_count": m["vote_count"],
                    "release_date": m.get("release_date", ""),
                    "poster_path": m.get("poster_path", "") or "",
                }
            time.sleep(0.25)

    os.makedirs(os.path.join(HERE, "data"), exist_ok=True)
    path = os.path.join(HERE, "data", "movies.csv")
    fields = [
        "id",
        "title",
        "genres",
        "overview",
        "vote_average",
        "vote_count",
        "release_date",
        "poster_path",
    ]
    with open(path, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=fields)
        writer.writeheader()
        writer.writerows(seen.values())
    print(f"saved {len(seen)} movies to {path}")


if __name__ == "__main__":
    main()
