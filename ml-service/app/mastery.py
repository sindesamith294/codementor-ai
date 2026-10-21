import numpy as np
from sklearn.linear_model import LogisticRegression
from sklearn.preprocessing import StandardScaler

class MasteryPredictor:
    def __init__(self):
        self.scaler = StandardScaler()
        self.model = LogisticRegression(random_state=42)
        self.classes = ["BEGINNER", "INTERMEDIATE", "ADVANCED", "MASTERED"]
        self._train_initial_model()

    def _train_initial_model(self):
        # Synthetic domain-curated dataset for student learning analytics
        # Features: [problems_attempted, problems_solved, accuracy_percent, avg_attempts_per_problem, high_diff_solved_ratio]
        X = np.array([
            [1, 0, 0.0, 1.0, 0.0],
            [2, 1, 50.0, 2.0, 0.0],
            [4, 2, 50.0, 2.5, 0.0],
            [6, 4, 66.7, 1.5, 0.2],
            [8, 6, 75.0, 1.3, 0.3],
            [12, 10, 83.3, 1.2, 0.5],
            [20, 18, 90.0, 1.1, 0.7],
            [30, 28, 93.3, 1.05, 0.9]
        ])
        # 0: BEGINNER, 1: INTERMEDIATE, 2: ADVANCED, 3: MASTERED
        y = np.array([0, 0, 1, 1, 2, 2, 3, 3])

        X_scaled = self.scaler.fit_transform(X)
        self.model.fit(X_scaled, y)

    def predict(self, problems_attempted: int, problems_solved: int, accuracy: float, avg_attempts: float = 1.5, high_diff_ratio: float = 0.2):
        if problems_attempted == 0:
            return {
                "mastery_level": "BEGINNER",
                "mastery_score": 0.0,
                "probabilities": {"BEGINNER": 1.0, "INTERMEDIATE": 0.0, "ADVANCED": 0.0, "MASTERED": 0.0}
            }

        features = np.array([[problems_attempted, problems_solved, accuracy, avg_attempts, high_diff_ratio]])
        features_scaled = self.scaler.transform(features)

        pred_class_idx = self.model.predict(features_scaled)[0]
        probs = self.model.predict_proba(features_scaled)[0]

        # Calculate continuous mastery score [0.0 - 1.0]
        # Weighted expectation of class levels
        weights = [0.15, 0.45, 0.75, 1.0]
        continuous_score = float(sum(p * w for p, w in zip(probs, weights)))

        return {
            "mastery_level": self.classes[pred_class_idx],
            "mastery_score": round(continuous_score, 4),
            "probabilities": {self.classes[i]: round(float(probs[i]), 4) for i in range(len(self.classes))}
        }
