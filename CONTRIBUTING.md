# Contributing to CodeMentor AI

Thank you for your interest in contributing to CodeMentor AI! We welcome bug reports, feature requests, documentation enhancements, and algorithmic problem submissions.

## Getting Started

1. **Fork the Repository**: Click the `Fork` button on GitHub.
2. **Clone your fork**:
   ```bash
   git clone https://github.com/<your-username>/codementor-ai.git
   cd codementor-ai
   ```
3. **Create a Feature Branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```

## Development Workflow

### Adding New Coding Problems
1. Add the problem definition, sample test cases, and starter code to `database/schema.sql`.
2. Add corresponding metadata to `frontend/src/data/mockData.js` for offline preview support.

### Improving the Machine Learning Recommender
- Recommendation algorithms reside in `ml-service/app/recommender.py`.
- Topic mastery models reside in `ml-service/app/mastery.py`.
- Run tests and verify fast inference times (< 50ms per recommendation query).

### Code Quality Standards
- **Java**: Follow Google Java Style Guide.
- **Python**: PEP 8 compliant, type hints where feasible.
- **React**: Clean functional components, accessible UI.

## Submitting Pull Requests
1. Commit your changes with clear, descriptive commit messages.
2. Push to your branch:
   ```bash
   git push origin feature/amazing-feature
   ```
3. Open a Pull Request on GitHub.
