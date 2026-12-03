"""Flask API for the MovieTracker ML recommender.

Endpoints:
  GET /health
      {"status": "ok", "movies": 500}
  GET /recommend?movie_ids=27205,157336&limit=10
      Movies most similar to the given liked movies, with a similarity score.

Run:  python app.py   (listens on http://localhost:5000)
"""
from flask import Flask, jsonify, request
from flask_cors import CORS

from recommender import Recommender

app = Flask(__name__)
CORS(app)
model = Recommender()


@app.get("/health")
def health():
    return jsonify({"status": "ok", "movies": len(model.movies)})


@app.get("/recommend")
def recommend():
    raw = request.args.get("movie_ids", "")
    try:
        ids = [int(x) for x in raw.split(",") if x.strip()]
    except ValueError:
        return jsonify({"error": "movie_ids must be comma-separated numbers"}), 400
    limit = request.args.get("limit", 10, type=int)
    limit = max(1, min(limit, 20))
    results = model.recommend(ids, limit=limit)
    return jsonify({"results": results, "count": len(results), "model": "tfidf-cosine"})


if __name__ == "__main__":
    print(
        f"ML recommender ready: {len(model.movies)} movies. "
        "Open http://localhost:5000/health"
    )
    app.run(host="127.0.0.1", port=5000)
