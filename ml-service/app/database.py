import os
import pandas as pd
from sqlalchemy import create_engine, text

DATABASE_URL = os.getenv("DATABASE_URL", "mysql+pymysql://root:root123@localhost:3306/codementor_ai")

def get_engine():
    try:
        return create_engine(DATABASE_URL, pool_pre_ping=True)
    except Exception as e:
        print(f"Warning: Failed to create DB engine: {e}")
        return None

def fetch_problems_df():
    engine = get_engine()
    if engine:
        try:
            query = """
            SELECT p.id, p.title, p.slug, p.description, p.difficulty, 
                   p.acceptance_rate, t.id as topic_id, t.name as topic_name
            FROM problems p
            JOIN topics t ON p.topic_id = t.id
            """
            return pd.read_sql(query, engine)
        except Exception as e:
            print(f"Database query error (fallback to seed dataset): {e}")

    # Fallback dataset if database is offline
    return pd.DataFrame([
        {
            "id": 1, "title": "Two Sum", "slug": "two-sum",
            "description": "Given an array of integers nums and an integer target, return indices of the two numbers that add up to target.",
            "difficulty": "EASY", "acceptance_rate": 52.4, "topic_id": 1, "topic_name": "Arrays"
        },
        {
            "id": 2, "title": "Container With Most Water", "slug": "container-with-most-water",
            "description": "Find two lines that together with the x-axis form a container holding maximum water.",
            "difficulty": "MEDIUM", "acceptance_rate": 54.1, "topic_id": 1, "topic_name": "Arrays"
        },
        {
            "id": 3, "title": "Valid Palindrome", "slug": "valid-palindrome",
            "description": "A phrase is a palindrome if after converting all uppercase letters into lowercase and removing non-alphanumeric characters, it reads same forward and backward.",
            "difficulty": "EASY", "acceptance_rate": 46.8, "topic_id": 2, "topic_name": "Strings"
        },
        {
            "id": 4, "title": "Reverse Linked List", "slug": "reverse-linked-list",
            "description": "Given the head of a singly linked list, reverse the list and return reversed list.",
            "difficulty": "EASY", "acceptance_rate": 75.3, "topic_id": 3, "topic_name": "Linked Lists"
        },
        {
            "id": 5, "title": "Merge Sort Implementation", "slug": "merge-sort-implementation",
            "description": "Implement the Merge Sort algorithm to sort an array of integers in ascending order divide and conquer.",
            "difficulty": "MEDIUM", "acceptance_rate": 62.0, "topic_id": 8, "topic_name": "Sorting"
        },
        {
            "id": 6, "title": "Longest Common Subsequence", "slug": "longest-common-subsequence",
            "description": "Given two strings text1 and text2, return the length of their longest common subsequence dynamic programming memoization.",
            "difficulty": "HARD", "acceptance_rate": 59.2, "topic_id": 10, "topic_name": "Dynamic Programming"
        }
    ])

def fetch_user_history(user_id: int):
    engine = get_engine()
    if engine:
        try:
            query = text("""
            SELECT s.problem_id, s.status, p.topic_id, t.name as topic_name, p.difficulty
            FROM submissions s
            JOIN problems p ON s.problem_id = p.id
            JOIN topics t ON p.topic_id = t.id
            WHERE s.user_id = :uid
            """)
            with engine.connect() as conn:
                result = conn.execute(query, {"uid": user_id})
                return pd.DataFrame(result.fetchall(), columns=["problem_id", "status", "topic_id", "topic_name", "difficulty"])
        except Exception as e:
            print(f"Error fetching user submissions: {e}")

    return pd.DataFrame(columns=["problem_id", "status", "topic_id", "topic_name", "difficulty"])
