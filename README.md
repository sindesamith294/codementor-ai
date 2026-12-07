# CodeMentor AI — Personalized Learning & Intelligent Code Review Platform

[![React](https://img.shields.io/badge/Frontend-React%2018%20%2B%20Vite-61dafb.svg)](https://reactjs.org/)
[![Spring Boot](https://img.shields.io/badge/Backend-Java%2017%20%2B%20Spring%20Boot%203-6db33f.svg)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/Database-MySQL%208.0-4479a1.svg)](https://www.mysql.com/)
[![FastAPI](https://img.shields.io/badge/ML%20Service-Python%20%2B%20scikit--learn-009688.svg)](https://fastapi.tiangolo.com/)
[![Judge0](https://img.shields.io/badge/Code%20Execution-Judge0%20API-orange.svg)](https://judge0.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)

> **LeetCode + AI Coding Mentor + Machine Learning Recommender**
> An intelligent practice platform for computer science students that identifies weak concepts, recommends tailored algorithmic questions via TF-IDF content-based filtering, and provides real-time AI code reviews with complexity and edge-case diagnostics.

---

## 🌟 Key Features

1. **Coding Problems & LeetCode Workspace**
   - Categorized by Topic (*Arrays, Strings, Linked Lists, Sorting, Dynamic Programming*) and Difficulty (*Easy, Medium, Hard*).
   - In-browser code workspace supporting **Python, Java, and C**.
   - Testcase execution against sample and hidden test cases with execution time (ms) and memory diagnostics.

2. **ML-Powered Personalized Learning Recommender**
   - **TF-IDF + Cosine Similarity**: Vectorizes problem descriptions and algorithmic tags to identify similar problem clusters.
   - **Content-Based Recommendation**: Tracks student error logs to automatically identify weak topics (e.g. mastery < 0.6) and recommend progressive remediation problems.
   - **Performance Ranking**: Dynamically shifts difficulty as accuracy improves.

3. **Intelligent AI Code Review Assistant**
   - Estimates Big-O **Time and Space Complexity** (e.g. $O(N)$ vs $O(N^2)$ loop detection).
   - Identifies critical edge cases (boundary indexes, empty inputs, duplicate elements, 32-bit integer overflow).
   - Delivers progressive, pedagogical hints before revealing solutions.

4. **Learning Analytics & Mastery Dashboard**
   - Topic-wise mastery progress bars evaluated using a trained Machine Learning Classifier (*Beginner, Intermediate, Advanced, Mastered*).
   - Interactive 30-day activity heatmap tracking daily practice consistency.
   - Acceptance rate, streak counter, and problem solve breakdowns.

---

## 🏗️ System Architecture

```
                    ┌────────────────────────┐
                    │   React 18 Frontend    │
                    │ (Vite + Monaco Editor) │
                    └───────────┬────────────┘
                                │ REST / JSON
                                ▼
                    ┌────────────────────────┐
                    │ Spring Boot 3 Backend  │
                    │  (Auth, Submissions,   │
                    │   Problem Catalog)     │
                    └───┬────────────────┬───┘
                        │                │
            Internal DB │                │ HTTP API
                        ▼                ▼
         ┌───────────────────┐    ┌─────────────────────────┐
         │  MySQL 8 Database │    │ Python FastAPI ML Engine│
         │  (7 Schema Tables)│    │ (TF-IDF + scikit-learn) │
         └───────────────────┘    └─────────────────────────┘
                                                 │
                                                 ▼
                                        ┌───────────────────┐
                                        │  Judge0 Sandbox   │
                                        │ (Code Execution)  │
                                        └───────────────────┘
```

---

## 📊 Database Schema (7 Tables)

1. `users`: Authentication, profile data, practice streaks.
2. `topics`: Data structures and algorithmic concepts (Arrays, Trees, DP, etc.).
3. `problems`: Coding questions, descriptions, starter code for C/Java/Python, constraints.
4. `test_cases`: Sample and hidden evaluation cases.
5. `submissions`: Source code, execution language, status, execution time, and compiler diagnostics.
6. `user_topic_performance`: Problems attempted/solved, accuracy, mastery level.
7. `recommendations`: ML-generated problem suggestions with relevance scores and reasoning.

---

## 🚀 Quickstart & Installation

### Option 1: Docker Compose (All-in-one)
```bash
cp .env.example .env
docker compose up --build
```
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:8080`
- ML Service: `http://localhost:8000`
- MySQL: `localhost:3306`

### Option 2: Running Locally

#### 1. Database
Import `database/schema.sql` into your local MySQL instance:
```bash
mysql -u root -p < database/schema.sql
```

#### 2. Backend (Spring Boot)
```bash
cd backend
mvn spring-boot:run
```

#### 3. ML Service (Python)
```bash
cd ml-service
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --port 8000
```

#### 4. Frontend (React)
```bash
cd frontend
npm install
npm run dev
```

---

## 👨‍💻 Tech Stack Summary

- **Frontend**: React 18, Vite, Lucide Icons, Vanilla CSS Design System.
- **Backend**: Java 17, Spring Boot 3.2, Spring Data JPA, Spring Security, JJWT.
- **Database**: MySQL 8.0, Hibernate ORM.
- **Machine Learning**: Python 3.10+, FastAPI, scikit-learn (TfidfVectorizer, LogisticRegression), NumPy, Pandas.
- **Execution**: Judge0 API sandboxed compiler integration.
---

## 📁 Repository Structure

``text
codementor-ai/
├── backend/            # Spring Boot 3 REST API, security, and submission service
├── frontend/           # React 18 + Vite UI workspace
├── ml-service/         # Python FastAPI ML recommender (TF-IDF + scikit-learn)
├── database/           # MySQL schema & seed scripts
├── docker-compose.yml  # Multi-service orchestration
├── .env.example        # Environment variable template
├── CONTRIBUTING.md     # Contribution guidelines
└── LICENSE             # MIT License
``

---

## 🤝 Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## 📄 License

This project is licensed under the [MIT License](LICENSE).