from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from app.recommender import ProblemRecommender
from app.mastery import MasteryPredictor

app = FastAPI(
    title="CodeMentor AI - Recommendation & ML Engine",
    description="Machine Learning service providing TF-IDF similarity, personalized question recommendations, and topic mastery classification.",
    version="1.0.0"
)

recommender = ProblemRecommender()
mastery_predictor = MasteryPredictor()

class RecommendRequest(BaseModel):
    user_id: int
    top_n: Optional[int] = 5

class SimilarRequest(BaseModel):
    problem_id: int
    top_n: Optional[int] = 3

class MasteryRequest(BaseModel):
    problems_attempted: int
    problems_solved: int
    accuracy: float
    avg_attempts: Optional[float] = 1.5
    high_diff_ratio: Optional[float] = 0.2

@app.get("/")
def root():
    return {
        "service": "CodeMentor AI ML Service",
        "status": "online",
        "algorithms": ["TF-IDF", "Cosine Similarity", "Logistic Regression Mastery Classifier"]
    }

@app.get("/health")
def health_check():
    return {"status": "healthy"}

@app.post("/recommend")
def get_recommendations(req: RecommendRequest):
    try:
        results = recommender.recommend_for_user(user_id=req.user_id, top_n=req.top_n)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/similar-problems")
def get_similar_problems(req: SimilarRequest):
    try:
        results = recommender.find_similar_problems(problem_id=req.problem_id, top_n=req.top_n)
        return results
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.post("/predict-mastery")
def predict_mastery(req: MasteryRequest):
    try:
        result = mastery_predictor.predict(
            problems_attempted=req.problems_attempted,
            problems_solved=req.problems_solved,
            accuracy=req.accuracy,
            avg_attempts=req.avg_attempts,
            high_diff_ratio=req.high_diff_ratio
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("app.main:app", host="0.0.0.0", port=8000, reload=True)
