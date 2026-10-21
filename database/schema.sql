-- ============================================
-- CodeMentor AI - Database Schema
-- ============================================

CREATE DATABASE IF NOT EXISTS codementor_ai;
USE codementor_ai;

-- ============================================
-- 1. Users Table
-- ============================================
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL UNIQUE,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    avatar_url VARCHAR(500),
    current_streak INT DEFAULT 0,
    max_streak INT DEFAULT 0,
    last_active_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- ============================================
-- 2. Topics Table
-- ============================================
CREATE TABLE topics (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    category VARCHAR(50),
    icon VARCHAR(50),
    display_order INT DEFAULT 0
);

-- ============================================
-- 3. Problems Table
-- ============================================
CREATE TABLE problems (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    slug VARCHAR(200) NOT NULL UNIQUE,
    description TEXT NOT NULL,
    input_format TEXT,
    output_format TEXT,
    constraints_text TEXT,
    difficulty ENUM('EASY', 'MEDIUM', 'HARD') NOT NULL DEFAULT 'EASY',
    topic_id BIGINT NOT NULL,
    starter_code_c TEXT,
    starter_code_java TEXT,
    starter_code_python TEXT,
    editorial TEXT,
    acceptance_rate DECIMAL(5,2) DEFAULT 0.00,
    total_submissions INT DEFAULT 0,
    total_accepted INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE,
    INDEX idx_difficulty (difficulty),
    INDEX idx_topic (topic_id)
);

-- ============================================
-- 4. Test Cases Table
-- ============================================
CREATE TABLE test_cases (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    problem_id BIGINT NOT NULL,
    input_data TEXT NOT NULL,
    expected_output TEXT NOT NULL,
    is_sample BOOLEAN DEFAULT FALSE,
    order_index INT DEFAULT 0,
    explanation TEXT,
    FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE,
    INDEX idx_problem (problem_id)
);

-- ============================================
-- 5. Submissions Table
-- ============================================
CREATE TABLE submissions (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    problem_id BIGINT NOT NULL,
    source_code TEXT NOT NULL,
    language VARCHAR(20) NOT NULL,
    status ENUM(
        'PENDING',
        'ACCEPTED',
        'WRONG_ANSWER',
        'COMPILATION_ERROR',
        'RUNTIME_ERROR',
        'TIME_LIMIT_EXCEEDED',
        'MEMORY_LIMIT_EXCEEDED'
    ) NOT NULL DEFAULT 'PENDING',
    passed_test_cases INT DEFAULT 0,
    total_test_cases INT DEFAULT 0,
    execution_time_ms INT,
    memory_used_kb INT,
    compiler_output TEXT,
    ai_review TEXT,
    submitted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_problem (problem_id),
    INDEX idx_user_problem (user_id, problem_id),
    INDEX idx_submitted_at (submitted_at)
);

-- ============================================
-- 6. User Topic Performance Table
-- ============================================
CREATE TABLE user_topic_performance (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    topic_id BIGINT NOT NULL,
    problems_attempted INT DEFAULT 0,
    problems_solved INT DEFAULT 0,
    accuracy DECIMAL(5,2) DEFAULT 0.00,
    mastery_score DECIMAL(5,4) DEFAULT 0.0000,
    mastery_level ENUM('BEGINNER', 'INTERMEDIATE', 'ADVANCED', 'MASTERED') DEFAULT 'BEGINNER',
    last_practiced TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE,
    UNIQUE KEY uk_user_topic (user_id, topic_id),
    INDEX idx_user (user_id),
    INDEX idx_mastery (mastery_score)
);

-- ============================================
-- 7. Recommendations Table
-- ============================================
CREATE TABLE recommendations (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    problem_id BIGINT NOT NULL,
    reason VARCHAR(500),
    relevance_score DECIMAL(5,4) DEFAULT 0.0000,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE,
    INDEX idx_user (user_id),
    INDEX idx_user_completed (user_id, is_completed)
);

-- ============================================
-- SEED DATA: Topics
-- ============================================
INSERT INTO topics (name, slug, description, category, icon, display_order) VALUES
('Arrays', 'arrays', 'Linear data structure storing elements in contiguous memory. Learn indexing, traversal, insertion, deletion, and searching.', 'Data Structures', '📊', 1),
('Strings', 'strings', 'Sequence of characters. Learn manipulation, pattern matching, and string algorithms.', 'Data Structures', '📝', 2),
('Linked Lists', 'linked-lists', 'Dynamic data structure with nodes connected via pointers. Learn singly, doubly, and circular linked lists.', 'Data Structures', '🔗', 3),
('Stacks & Queues', 'stacks-queues', 'LIFO and FIFO data structures. Learn push, pop, enqueue, dequeue, and their applications.', 'Data Structures', '📚', 4),
('Trees', 'trees', 'Hierarchical data structure. Learn binary trees, BST, AVL trees, and tree traversals.', 'Data Structures', '🌳', 5),
('Graphs', 'graphs', 'Network of nodes and edges. Learn BFS, DFS, shortest path, and graph algorithms.', 'Data Structures', '🕸️', 6),
('Hash Maps', 'hash-maps', 'Key-value pair storage with O(1) average lookup. Learn hashing, collision resolution, and applications.', 'Data Structures', '🗺️', 7),
('Sorting', 'sorting', 'Algorithms to arrange elements in order. Learn bubble, selection, insertion, merge, quick, and heap sort.', 'Algorithms', '🔄', 8),
('Searching', 'searching', 'Algorithms to find elements. Learn linear search, binary search, and their variants.', 'Algorithms', '🔍', 9),
('Dynamic Programming', 'dynamic-programming', 'Optimization technique using memoization and tabulation. Solve overlapping subproblems efficiently.', 'Algorithms', '🧩', 10),
('Recursion', 'recursion', 'Functions that call themselves. Learn base cases, recursive thinking, and backtracking.', 'Algorithms', '🔁', 11),
('Two Pointers', 'two-pointers', 'Technique using two pointers to solve problems efficiently. Common in array and string problems.', 'Techniques', '👉', 12),
('Sliding Window', 'sliding-window', 'Technique for problems involving contiguous subarrays or substrings of fixed or variable length.', 'Techniques', '🪟', 13),
('Greedy', 'greedy', 'Make locally optimal choices at each step. Learn when greedy approach works and when it fails.', 'Algorithms', '💰', 14),
('Bit Manipulation', 'bit-manipulation', 'Operations on binary representations. Learn AND, OR, XOR, shifts, and bit tricks.', 'Techniques', '⚡', 15);

-- ============================================
-- SEED DATA: Sample Problems
-- ============================================
INSERT INTO problems (title, slug, description, input_format, output_format, constraints_text, difficulty, topic_id, starter_code_c, starter_code_java, starter_code_python) VALUES

-- Arrays - Easy
('Two Sum', 'two-sum',
'Given an array of integers `nums` and an integer `target`, return the indices of the two numbers that add up to `target`.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.\n\nYou can return the answer in any order.\n\n**Example 1:**\n```\nInput: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]\nExplanation: Because nums[0] + nums[1] == 9, we return [0, 1].\n```\n\n**Example 2:**\n```\nInput: nums = [3, 2, 4], target = 6\nOutput: [1, 2]\n```',
'First line: n (size of array)\nSecond line: n space-separated integers\nThird line: target integer',
'Two space-separated indices',
'2 <= nums.length <= 10^4\n-10^9 <= nums[i] <= 10^9\n-10^9 <= target <= 10^9\nOnly one valid answer exists.',
'EASY', 1,
'#include <stdio.h>\n#include <stdlib.h>\n\nint* twoSum(int* nums, int numsSize, int target, int* returnSize) {\n    // Your code here\n}\n\nint main() {\n    int n, target;\n    scanf(\"%d\", &n);\n    int nums[n];\n    for (int i = 0; i < n; i++) scanf(\"%d\", &nums[i]);\n    scanf(\"%d\", &target);\n    int returnSize;\n    int* result = twoSum(nums, n, target, &returnSize);\n    printf(\"%d %d\\n\", result[0], result[1]);\n    free(result);\n    return 0;\n}',
'import java.util.*;\n\npublic class Solution {\n    public int[] twoSum(int[] nums, int target) {\n        // Your code here\n        return new int[]{};\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] nums = new int[n];\n        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();\n        int target = sc.nextInt();\n        Solution sol = new Solution();\n        int[] result = sol.twoSum(nums, target);\n        System.out.println(result[0] + \" \" + result[1]);\n    }\n}',
'def two_sum(nums, target):\n    # Your code here\n    pass\n\nif __name__ == \"__main__\":\n    n = int(input())\n    nums = list(map(int, input().split()))\n    target = int(input())\n    result = two_sum(nums, target)\n    print(result[0], result[1])'),

-- Arrays - Medium
('Container With Most Water', 'container-with-most-water',
'Given `n` non-negative integers `height` where each represents a point at coordinate `(i, height[i])`, find two lines that together with the x-axis form a container that holds the most water.\n\nReturn the maximum amount of water a container can store.\n\n**Example:**\n```\nInput: height = [1, 8, 6, 2, 5, 4, 8, 3, 7]\nOutput: 49\nExplanation: The vertical lines at index 1 and 8 form the container with the most water (7 * 7 = 49).\n```',
'First line: n (size of array)\nSecond line: n space-separated integers',
'A single integer (maximum area)',
'n >= 2\n0 <= height[i] <= 10^4',
'MEDIUM', 1,
'#include <stdio.h>\n\nint maxArea(int* height, int heightSize) {\n    // Your code here\n    return 0;\n}\n\nint main() {\n    int n;\n    scanf(\"%d\", &n);\n    int height[n];\n    for (int i = 0; i < n; i++) scanf(\"%d\", &height[i]);\n    printf(\"%d\\n\", maxArea(height, n));\n    return 0;\n}',
'import java.util.*;\n\npublic class Solution {\n    public int maxArea(int[] height) {\n        // Your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] height = new int[n];\n        for (int i = 0; i < n; i++) height[i] = sc.nextInt();\n        System.out.println(new Solution().maxArea(height));\n    }\n}',
'def max_area(height):\n    # Your code here\n    pass\n\nif __name__ == \"__main__\":\n    n = int(input())\n    height = list(map(int, input().split()))\n    print(max_area(height))'),

-- Strings - Easy
('Valid Palindrome', 'valid-palindrome',
'A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.\n\nGiven a string `s`, return `true` if it is a palindrome, or `false` otherwise.\n\n**Example 1:**\n```\nInput: s = \"A man, a plan, a canal: Panama\"\nOutput: true\nExplanation: \"amanaplanacanalpanama\" is a palindrome.\n```\n\n**Example 2:**\n```\nInput: s = \"race a car\"\nOutput: false\n```',
'A single line string',
'true or false',
'1 <= s.length <= 2 * 10^5\ns consists only of printable ASCII characters.',
'EASY', 2,
'#include <stdio.h>\n#include <string.h>\n#include <ctype.h>\n#include <stdbool.h>\n\nbool isPalindrome(char* s) {\n    // Your code here\n    return false;\n}\n\nint main() {\n    char s[200001];\n    fgets(s, sizeof(s), stdin);\n    s[strcspn(s, \"\\n\")] = 0;\n    printf(\"%s\\n\", isPalindrome(s) ? \"true\" : \"false\");\n    return 0;\n}',
'import java.util.*;\n\npublic class Solution {\n    public boolean isPalindrome(String s) {\n        // Your code here\n        return false;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String s = sc.nextLine();\n        System.out.println(new Solution().isPalindrome(s));\n    }\n}',
'def is_palindrome(s):\n    # Your code here\n    pass\n\nif __name__ == \"__main__\":\n    s = input()\n    print(\"true\" if is_palindrome(s) else \"false\")'),

-- Linked Lists - Easy
('Reverse Linked List', 'reverse-linked-list',
'Given the `head` of a singly linked list, reverse the list, and return the reversed list.\n\n**Example 1:**\n```\nInput: head = [1, 2, 3, 4, 5]\nOutput: [5, 4, 3, 2, 1]\n```\n\n**Example 2:**\n```\nInput: head = [1, 2]\nOutput: [2, 1]\n```',
'First line: n (number of nodes)\nSecond line: n space-separated integers',
'Space-separated integers of the reversed list',
'The number of nodes in the list is in the range [0, 5000].\n-5000 <= Node.val <= 5000',
'EASY', 3,
'#include <stdio.h>\n#include <stdlib.h>\n\nstruct ListNode {\n    int val;\n    struct ListNode *next;\n};\n\nstruct ListNode* reverseList(struct ListNode* head) {\n    // Your code here\n    return NULL;\n}\n\nint main() {\n    int n;\n    scanf(\"%d\", &n);\n    // Build list and test\n    return 0;\n}',
'import java.util.*;\n\npublic class Solution {\n    static class ListNode {\n        int val;\n        ListNode next;\n        ListNode(int val) { this.val = val; }\n    }\n\n    public ListNode reverseList(ListNode head) {\n        // Your code here\n        return null;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        // Build list and test\n    }\n}',
'class ListNode:\n    def __init__(self, val=0, next=None):\n        self.val = val\n        self.next = next\n\ndef reverse_list(head):\n    # Your code here\n    pass\n\nif __name__ == \"__main__\":\n    n = int(input())\n    values = list(map(int, input().split()))\n    # Build list and test'),

-- Sorting - Medium
('Merge Sort Implementation', 'merge-sort-implementation',
'Implement the **Merge Sort** algorithm to sort an array of integers in ascending order.\n\nMerge Sort is a divide-and-conquer algorithm that:\n1. Divides the array into two halves\n2. Recursively sorts each half\n3. Merges the sorted halves\n\n**Example:**\n```\nInput: [38, 27, 43, 3, 9, 82, 10]\nOutput: [3, 9, 10, 27, 38, 43, 82]\n```',
'First line: n (size of array)\nSecond line: n space-separated integers',
'Space-separated integers in sorted order',
'1 <= n <= 10^5\n-10^9 <= arr[i] <= 10^9',
'MEDIUM', 8,
'#include <stdio.h>\n\nvoid mergeSort(int arr[], int left, int right) {\n    // Your code here\n}\n\nint main() {\n    int n;\n    scanf(\"%d\", &n);\n    int arr[n];\n    for (int i = 0; i < n; i++) scanf(\"%d\", &arr[i]);\n    mergeSort(arr, 0, n - 1);\n    for (int i = 0; i < n; i++) printf(\"%d \", arr[i]);\n    printf(\"\\n\");\n    return 0;\n}',
'import java.util.*;\n\npublic class Solution {\n    public void mergeSort(int[] arr, int left, int right) {\n        // Your code here\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        int[] arr = new int[n];\n        for (int i = 0; i < n; i++) arr[i] = sc.nextInt();\n        new Solution().mergeSort(arr, 0, n - 1);\n        StringBuilder sb = new StringBuilder();\n        for (int i = 0; i < n; i++) sb.append(arr[i]).append(\" \");\n        System.out.println(sb.toString().trim());\n    }\n}',
'def merge_sort(arr):\n    # Your code here\n    pass\n\nif __name__ == \"__main__\":\n    n = int(input())\n    arr = list(map(int, input().split()))\n    merge_sort(arr)\n    print(\" \".join(map(str, arr)))'),

-- Dynamic Programming - Hard
('Longest Common Subsequence', 'longest-common-subsequence',
'Given two strings `text1` and `text2`, return the length of their **longest common subsequence**. If there is no common subsequence, return `0`.\n\nA **subsequence** of a string is a new string generated from the original string with some characters (can be none) deleted without changing the relative order of the remaining characters.\n\n**Example 1:**\n```\nInput: text1 = \"abcde\", text2 = \"ace\"\nOutput: 3\nExplanation: The longest common subsequence is \"ace\" and its length is 3.\n```\n\n**Example 2:**\n```\nInput: text1 = \"abc\", text2 = \"def\"\nOutput: 0\nExplanation: There is no such common subsequence.\n```',
'First line: text1\nSecond line: text2',
'A single integer (length of LCS)',
'1 <= text1.length, text2.length <= 1000\ntext1 and text2 consist of only lowercase English characters.',
'HARD', 10,
'#include <stdio.h>\n#include <string.h>\n\nint longestCommonSubsequence(char* text1, char* text2) {\n    // Your code here\n    return 0;\n}\n\nint main() {\n    char text1[1001], text2[1001];\n    scanf(\"%s\", text1);\n    scanf(\"%s\", text2);\n    printf(\"%d\\n\", longestCommonSubsequence(text1, text2));\n    return 0;\n}',
'import java.util.*;\n\npublic class Solution {\n    public int longestCommonSubsequence(String text1, String text2) {\n        // Your code here\n        return 0;\n    }\n\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        String text1 = sc.nextLine();\n        String text2 = sc.nextLine();\n        System.out.println(new Solution().longestCommonSubsequence(text1, text2));\n    }\n}',
'def longest_common_subsequence(text1, text2):\n    # Your code here\n    pass\n\nif __name__ == \"__main__\":\n    text1 = input()\n    text2 = input()\n    print(longest_common_subsequence(text1, text2))');

-- ============================================
-- SEED DATA: Test Cases
-- ============================================

-- Two Sum test cases
INSERT INTO test_cases (problem_id, input_data, expected_output, is_sample, order_index, explanation) VALUES
(1, '4\n2 7 11 15\n9', '0 1', TRUE, 1, 'nums[0] + nums[1] = 2 + 7 = 9'),
(1, '3\n3 2 4\n6', '1 2', TRUE, 2, 'nums[1] + nums[2] = 2 + 4 = 6'),
(1, '2\n3 3\n6', '0 1', FALSE, 3, NULL),
(1, '5\n1 5 3 7 2\n8', '0 3', FALSE, 4, NULL),
(1, '4\n-1 -2 -3 -4\n-6', '1 3', FALSE, 5, NULL);

-- Container With Most Water test cases
INSERT INTO test_cases (problem_id, input_data, expected_output, is_sample, order_index) VALUES
(2, '9\n1 8 6 2 5 4 8 3 7', '49', TRUE, 1),
(2, '2\n1 1', '1', TRUE, 2),
(2, '5\n4 3 2 1 4', '16', FALSE, 3),
(2, '6\n1 2 1 2 1 2', '6', FALSE, 4);

-- Valid Palindrome test cases
INSERT INTO test_cases (problem_id, input_data, expected_output, is_sample, order_index) VALUES
(3, 'A man, a plan, a canal: Panama', 'true', TRUE, 1),
(3, 'race a car', 'false', TRUE, 2),
(3, ' ', 'true', FALSE, 3),
(3, 'Was it a car or a cat I saw?', 'true', FALSE, 4);

-- Reverse Linked List test cases
INSERT INTO test_cases (problem_id, input_data, expected_output, is_sample, order_index) VALUES
(4, '5\n1 2 3 4 5', '5 4 3 2 1', TRUE, 1),
(4, '2\n1 2', '2 1', TRUE, 2),
(4, '1\n1', '1', FALSE, 3),
(4, '4\n10 20 30 40', '40 30 20 10', FALSE, 4);

-- Merge Sort test cases
INSERT INTO test_cases (problem_id, input_data, expected_output, is_sample, order_index) VALUES
(5, '7\n38 27 43 3 9 82 10', '3 9 10 27 38 43 82', TRUE, 1),
(5, '5\n5 4 3 2 1', '1 2 3 4 5', TRUE, 2),
(5, '1\n42', '42', FALSE, 3),
(5, '6\n-3 7 0 -1 5 2', '-3 -1 0 2 5 7', FALSE, 4);

-- LCS test cases
INSERT INTO test_cases (problem_id, input_data, expected_output, is_sample, order_index) VALUES
(6, 'abcde\nace', '3', TRUE, 1),
(6, 'abc\nabc', '3', TRUE, 2),
(6, 'abc\ndef', '0', FALSE, 3),
(6, 'abcba\nabcbcba', '5', FALSE, 4);
