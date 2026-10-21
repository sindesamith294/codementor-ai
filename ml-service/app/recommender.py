import numpy as np
import pandas as pd
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
from app.database import fetch_problems_df, fetch_user_history

class ProblemRecommender:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(stop_words="english", ngram_range=(1, 2))
        self.tfidf_matrix = None
        self.problems_df = None
        self._fit()

    def _fit(self):
        self.problems_df = fetch_problems_df()
        # Combine title, topic name, difficulty, and description into corpus
        corpus = (
            self.problems_df["title"] + " " +
            self.problems_df["topic_name"] + " " +
            self.problems_df["difficulty"] + " " +
            self.problems_df["description"]
        )
        self.tfidf_matrix = self.vectorizer.fit_transform(corpus)

    def find_similar_problems(self, problem_id: int, top_n: int = 3):
        self._fit()
        if problem_id not in self.problems_df["id"].values:
            return []

        idx = self.problems_df.index[self.problems_df["id"] == problem_id][0]
        cosine_sim = cosine_similarity(self.tfidf_matrix[idx], self.tfidf_matrix).flatten()

        # Sort indices excluding self
        sim_indices = cosine_sim.argsort()[::-1]
        sim_indices = [i for i in sim_indices if i != idx][:top_n]

        results = []
        for i in sim_indices:
            row = self.problems_df.iloc[i]
            results.append({
                "problem_id": int(row["id"]),
                "title": row["title"],
                "topic_name": row["topic_name"],
                "difficulty": row["difficulty"],
                "similarity_score": round(float(cosine_sim[i]), 4)
            })
        return results

    def recommend_for_user(self, user_id: int, top_n: int = 5):
        self._fit()
        user_history = fetch_user_history(user_id)
        solved_ids = set()
        failed_topic_counts = {}

        if not user_history.empty:
            solved_ids = set(user_history[user_history["status"] == "ACCEPTED"]["problem_id"].unique())
            failed_submissions = user_history[user_history["status"] != "ACCEPTED"]
            for _, row in failed_submissions.iterrows():
                tname = row["topic_name"]
                failed_topic_counts[tname] = failed_topic_counts.get(tname, 0) + 1

        unsolved_df = self.problems_df[~self.problems_df["id"].isin(solved_ids)]
        if unsolved_df.empty:
            unsolved_df = self.problems_df

        recommendations = []
        for _, row in unsolved_df.iterrows():
            pid = int(row["id"])
            tname = row["topic_name"]
            diff = row["difficulty"]

            # Content-based scoring: weak topic boost
            base_score = 0.50
            reason = f"Essential practice in {tname}"

            if tname in failed_topic_counts:
                boost = min(0.40, failed_topic_counts[tname] * 0.15)
                base_score += boost
                reason = f"Targeted practice: You have {failed_topic_counts[tname]} failed attempt(s) in {tname}. Master this concept next!"
            elif diff == "EASY":
                base_score += 0.25
                reason = f"High-yield beginner problem in {tname} to solidify foundational concepts."
            elif diff == "MEDIUM":
                base_score += 0.20
                reason = f"Level-up challenge in {tname} for pattern recognition."

            recommendations.append({
                "problem_id": pid,
                "title": row["title"],
                "topic_name": tname,
                "difficulty": diff,
                "reason": reason,
                "score": round(min(0.99, base_score), 4)
            })

        # Sort by score descending
        recommendations.sort(key=lambda x: x["score"], reverse=True)
        return recommendations[:top_n]
