export const MOCK_TOPICS = [
  { id: 1, name: "Arrays", slug: "arrays", icon: "📊", problemCount: 14, category: "Data Structures" },
  { id: 2, name: "Strings", slug: "strings", icon: "📝", problemCount: 12, category: "Data Structures" },
  { id: 3, name: "Linked Lists", slug: "linked-lists", icon: "🔗", problemCount: 9, category: "Data Structures" },
  { id: 4, name: "Stacks & Queues", slug: "stacks-queues", icon: "📚", problemCount: 8, category: "Data Structures" },
  { id: 5, name: "Trees", slug: "trees", icon: "🌳", problemCount: 11, category: "Data Structures" },
  { id: 6, name: "Sorting", slug: "sorting", icon: "🔄", problemCount: 7, category: "Algorithms" },
  { id: 7, name: "Searching", slug: "searching", icon: "🔍", problemCount: 6, category: "Algorithms" },
  { id: 8, name: "Dynamic Programming", slug: "dynamic-programming", icon: "🧩", problemCount: 15, category: "Algorithms" },
  { id: 9, name: "Two Pointers", slug: "two-pointers", icon: "👉", problemCount: 10, category: "Techniques" },
];

export const MOCK_PROBLEMS = [
  {
    id: 1,
    title: "Two Sum",
    slug: "two-sum",
    topicName: "Arrays",
    topicSlug: "arrays",
    difficulty: "EASY",
    acceptanceRate: "52.40",
    totalSubmissions: 14820,
    status: "solved",
    description: `Given an array of integers \`nums\` and an integer \`target\`, return indices of the two numbers such that they add up to \`target\`.

You may assume that each input would have **exactly one solution**, and you may not use the same element twice.

You can return the answer in any order.`,
    inputFormat: "First line: n (size of array)\nSecond line: n space-separated integers\nThird line: target integer",
    outputFormat: "Two space-separated indices representing 0-indexed positions",
    constraintsText: "• 2 <= nums.length <= 10^4\n• -10^9 <= nums[i] <= 10^9\n• -10^9 <= target <= 10^9\n• Only one valid answer exists.",
    sampleTestCases: [
      { id: 101, inputData: "4\n2 7 11 15\n9", expectedOutput: "0 1", explanation: "Because nums[0] + nums[1] == 2 + 7 == 9, we return 0 1." },
      { id: 102, inputData: "3\n3 2 4\n6", expectedOutput: "1 2", explanation: "nums[1] + nums[2] == 2 + 4 == 6, we return 1 2." }
    ],
    starterCodePython: `def two_sum(nums, target):
    # Hint: A Hash Map allows O(1) lookup for complements
    seen = {}
    for i, num in enumerate(nums):
        complement = target - num
        if complement in seen:
            return [seen[complement], i]
        seen[num] = i
    return []

if __name__ == "__main__":
    n = int(input())
    nums = list(map(int, input().split()))
    target = int(input())
    res = two_sum(nums, target)
    print(f"{res[0]} {res[1]}")`,
    starterCodeJava: `import java.util.*;

public class Solution {
    public int[] twoSum(int[] nums, int target) {
        Map<Integer, Integer> map = new HashMap<>();
        for (int i = 0; i < nums.length; i++) {
            int complement = target - nums[i];
            if (map.containsKey(complement)) {
                return new int[] { map.get(complement), i };
            }
            map.put(nums[i], i);
        }
        return new int[]{};
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] nums = new int[n];
        for (int i = 0; i < n; i++) nums[i] = sc.nextInt();
        int target = sc.nextInt();
        Solution sol = new Solution();
        int[] res = sol.twoSum(nums, target);
        System.out.println(res[0] + " " + res[1]);
    }
}`,
    starterCodeC: `#include <stdio.h>
#include <stdlib.h>

int* twoSum(int* nums, int numsSize, int target, int* returnSize) {
    *returnSize = 2;
    int* res = (int*)malloc(2 * sizeof(int));
    for (int i = 0; i < numsSize; i++) {
        for (int j = i + 1; j < numsSize; j++) {
            if (nums[i] + nums[j] == target) {
                res[0] = i;
                res[1] = j;
                return res;
            }
        }
    }
    return res;
}

int main() {
    int n, target;
    if (scanf("%d", &n) != 1) return 0;
    int nums[n];
    for (int i = 0; i < n; i++) scanf("%d", &nums[i]);
    scanf("%d", &target);
    int returnSize;
    int* res = twoSum(nums, n, target, &returnSize);
    printf("%d %d\\n", res[0], res[1]);
    free(res);
    return 0;
}`
  },
  {
    id: 2,
    title: "Container With Most Water",
    slug: "container-with-most-water",
    topicName: "Arrays",
    topicSlug: "arrays",
    difficulty: "MEDIUM",
    acceptanceRate: "54.10",
    totalSubmissions: 9240,
    status: "attempted",
    description: `You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i-th\` line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that together with the x-axis form a container, such that the container contains the most water.

Return the maximum amount of water a container can store.`,
    inputFormat: "First line: n (size of array)\nSecond line: n space-separated heights",
    outputFormat: "A single integer denoting max water volume",
    constraintsText: "• n >= 2\n• 0 <= height[i] <= 10^4",
    sampleTestCases: [
      { id: 201, inputData: "9\n1 8 6 2 5 4 8 3 7", expectedOutput: "49", explanation: "The vertical lines at indices 1 and 8 form container of area 7 * min(8, 7) = 49." }
    ],
    starterCodePython: `def max_area(height):
    left, right = 0, len(height) - 1
    max_w = 0
    while left < right:
        h = min(height[left], height[right])
        max_w = max(max_w, h * (right - left))
        if height[left] < height[right]:
            left += 1
        else:
            right -= 1
    return max_w

if __name__ == "__main__":
    n = int(input())
    height = list(map(int, input().split()))
    print(max_area(height))`,
    starterCodeJava: `import java.util.*;

public class Solution {
    public int maxArea(int[] height) {
        int left = 0, right = height.length - 1;
        int max = 0;
        while (left < right) {
            int h = Math.min(height[left], height[right]);
            max = Math.max(max, h * (right - left));
            if (height[left] < height[right]) left++;
            else right--;
        }
        return max;
    }
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int n = sc.nextInt();
        int[] h = new int[n];
        for (int i = 0; i < n; i++) h[i] = sc.nextInt();
        System.out.println(new Solution().maxArea(h));
    }
}`,
    starterCodeC: `#include <stdio.h>

int maxArea(int* height, int heightSize) {
    int left = 0, right = heightSize - 1;
    int max = 0;
    while (left < right) {
        int h = height[left] < height[right] ? height[left] : height[right];
        int area = h * (right - left);
        if (area > max) max = area;
        if (height[left] < height[right]) left++;
        else right--;
    }
    return max;
}

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    int h[n];
    for (int i = 0; i < n; i++) scanf("%d", &h[i]);
    printf("%d\\n", maxArea(h, n));
    return 0;
}`
  },
  {
    id: 3,
    title: "Valid Palindrome",
    slug: "valid-palindrome",
    topicName: "Strings",
    topicSlug: "strings",
    difficulty: "EASY",
    acceptanceRate: "46.80",
    totalSubmissions: 12100,
    status: "todo",
    description: `A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward.

Alphanumeric characters include letters and numbers.

Given a string \`s\`, return \`true\` if it is a palindrome, or \`false\` otherwise.`,
    inputFormat: "A single line containing string s",
    outputFormat: "true or false",
    constraintsText: "• 1 <= s.length <= 2 * 10^5\n• s consists of printable ASCII characters",
    sampleTestCases: [
      { id: 301, inputData: "A man, a plan, a canal: Panama", expectedOutput: "true", explanation: "\"amanaplanacanalpanama\" reads identically forward and reverse." }
    ],
    starterCodePython: `def is_palindrome(s: str) -> bool:
    filtered = [c.lower() for c in s if c.isalnum()]
    return filtered == filtered[::-1]

if __name__ == "__main__":
    import sys
    line = sys.stdin.read().strip()
    print("true" if is_palindrome(line) else "false")`,
    starterCodeJava: `import java.util.*;

public class Solution {
    public boolean isPalindrome(String s) {
        int l = 0, r = s.length() - 1;
        while (l < r) {
            while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
            while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
            if (Character.toLowerCase(s.charAt(l)) != Character.toLowerCase(s.charAt(r))) {
                return false;
            }
            l++; r--;
        }
        return true;
    }
}`,
    starterCodeC: `#include <stdio.h>
#include <ctype.h>
#include <string.h>
#include <stdbool.h>

bool isPalindrome(char* s) {
    int l = 0, r = strlen(s) - 1;
    while (l < r) {
        while (l < r && !isalnum(s[l])) l++;
        while (l < r && !isalnum(s[r])) r--;
        if (tolower(s[l]) != tolower(s[r])) return false;
        l++; r--;
    }
    return true;
}`
  },
  {
    id: 4,
    title: "Reverse Linked List",
    slug: "reverse-linked-list",
    topicName: "Linked Lists",
    topicSlug: "linked-lists",
    difficulty: "EASY",
    acceptanceRate: "75.30",
    totalSubmissions: 15400,
    status: "todo",
    description: `Given the \`head\` of a singly linked list, reverse the list, and return the reversed list.`,
    inputFormat: "First line: n\nSecond line: n integers",
    outputFormat: "Reversed elements space-separated",
    constraintsText: "• The number of nodes in the list is [0, 5000]\n• -5000 <= Node.val <= 5000",
    sampleTestCases: [
      { id: 401, inputData: "5\n1 2 3 4 5", expectedOutput: "5 4 3 2 1" }
    ],
    starterCodePython: `class ListNode:
    def __init__(self, val=0, next=None):
        self.val = val
        self.next = next

def reverse_list(head):
    prev = None
    curr = head
    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt
    return prev`,
    starterCodeJava: `public class Solution {
    static class ListNode { int val; ListNode next; ListNode(int v){val=v;} }
    public ListNode reverseList(ListNode head) {
        ListNode prev = null, curr = head;
        while (curr != null) {
            ListNode next = curr.next;
            curr.next = prev;
            prev = curr;
            curr = next;
        }
        return prev;
    }
}`,
    starterCodeC: `struct ListNode* reverseList(struct ListNode* head) {
    struct ListNode* prev = NULL;
    struct ListNode* curr = head;
    while (curr != NULL) {
        struct ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`
  },
  {
    id: 5,
    title: "Merge Sort Implementation",
    slug: "merge-sort-implementation",
    topicName: "Sorting",
    topicSlug: "sorting",
    difficulty: "MEDIUM",
    acceptanceRate: "62.00",
    totalSubmissions: 6310,
    status: "todo",
    description: `Implement the **Merge Sort** algorithm to sort an array of integers in ascending order. Divide and Conquer strategy.`,
    inputFormat: "First line: n\nSecond line: n space-separated integers",
    outputFormat: "Sorted elements space-separated",
    constraintsText: "• 1 <= n <= 10^5\n• -10^9 <= arr[i] <= 10^9",
    sampleTestCases: [
      { id: 501, inputData: "7\n38 27 43 3 9 82 10", expectedOutput: "3 9 10 27 38 43 82" }
    ],
    starterCodePython: `def merge_sort(arr):
    if len(arr) <= 1:
        return arr
    mid = len(arr) // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])
    return merge(left, right)

def merge(left, right):
    res = []
    i = j = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            res.append(left[i]); i += 1
        else:
            res.append(right[j]); j += 1
    res.extend(left[i:])
    res.extend(right[j:])
    return res`,
    starterCodeJava: `public class Solution {
    public void mergeSort(int[] arr, int l, int r) {
        if (l < r) {
            int m = l + (r - l) / 2;
            mergeSort(arr, l, m);
            mergeSort(arr, m + 1, r);
            merge(arr, l, m, r);
        }
    }
}`,
    starterCodeC: `void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`
  },
  {
    id: 6,
    title: "Longest Common Subsequence",
    slug: "longest-common-subsequence",
    topicName: "Dynamic Programming",
    topicSlug: "dynamic-programming",
    difficulty: "HARD",
    acceptanceRate: "59.20",
    totalSubmissions: 4120,
    status: "todo",
    description: `Given two strings \`text1\` and \`text2\`, return the length of their **longest common subsequence**. If there is no common subsequence, return \`0\`.`,
    inputFormat: "First line: text1\nSecond line: text2",
    outputFormat: "Length of LCS integer",
    constraintsText: "• 1 <= text1.length, text2.length <= 1000\n• Lowercase English letters only",
    sampleTestCases: [
      { id: 601, inputData: "abcde\nace", expectedOutput: "3", explanation: "LCS is 'ace' of length 3." }
    ],
    starterCodePython: `def longest_common_subsequence(text1: str, text2: str) -> int:
    m, n = len(text1), len(text2)
    dp = [[0] * (n + 1) for _ in range(m + 1)]
    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if text1[i - 1] == text2[j - 1]:
                dp[i][j] = dp[i - 1][j - 1] + 1
            else:
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1])
    return dp[m][n]`,
    starterCodeJava: `public class Solution {
    public int longestCommonSubsequence(String text1, String text2) {
        int m = text1.length(), n = text2.length();
        int[][] dp = new int[m + 1][n + 1];
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (text1.charAt(i - 1) == text2.charAt(j - 1)) {
                    dp[i][j] = dp[i - 1][j - 1] + 1;
                } else {
                    dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
                }
            }
        }
        return dp[m][n];
    }
}`,
    starterCodeC: `int longestCommonSubsequence(char* text1, char* text2) {
    // 2D DP array implementation
    return 0;
}`
  }
];

export const MOCK_USER = {
  id: 1,
  username: "alex_coder",
  fullName: "Alex Rivera",
  email: "alex.coder@codementor.ai",
  currentStreak: 5,
  maxStreak: 12,
  totalSolved: 14,
  totalSubmissions: 28,
  acceptanceRate: "50.00"
};

export const MOCK_TOPIC_PERFORMANCES = [
  { topicId: 1, topicName: "Arrays", topicSlug: "arrays", icon: "📊", problemsAttempted: 8, problemsSolved: 4, accuracy: 50.0, masteryScore: 0.48, masteryLevel: "INTERMEDIATE" },
  { topicId: 2, topicName: "Strings", topicSlug: "strings", icon: "📝", problemsAttempted: 6, problemsSolved: 5, accuracy: 83.3, masteryScore: 0.82, masteryLevel: "MASTERED" },
  { topicId: 3, topicName: "Linked Lists", topicSlug: "linked-lists", icon: "🔗", problemsAttempted: 4, problemsSolved: 1, accuracy: 25.0, masteryScore: 0.22, masteryLevel: "BEGINNER" },
  { topicId: 6, topicName: "Sorting", topicSlug: "sorting", icon: "🔄", problemsAttempted: 5, problemsSolved: 3, accuracy: 60.0, masteryScore: 0.61, masteryLevel: "ADVANCED" },
  { topicId: 8, topicName: "Dynamic Programming", topicSlug: "dynamic-programming", icon: "🧩", problemsAttempted: 5, problemsSolved: 1, accuracy: 20.0, masteryScore: 0.18, masteryLevel: "BEGINNER" },
];

export const MOCK_RECOMMENDATIONS = [
  {
    id: 1,
    problemId: 2,
    problemTitle: "Container With Most Water",
    problemSlug: "container-with-most-water",
    difficulty: "MEDIUM",
    topicName: "Arrays",
    reason: "Targeted practice: You struggled with pointer bounds in Arrays (48% mastery). This will solidify Two-Pointer array patterns.",
    relevanceScore: 0.9450
  },
  {
    id: 2,
    problemId: 4,
    problemTitle: "Reverse Linked List",
    problemSlug: "reverse-linked-list",
    difficulty: "EASY",
    topicName: "Linked Lists",
    reason: "Foundational revision: Linked Lists detected as a weak concept (25% accuracy). Start with this essential pointer manipulation problem.",
    relevanceScore: 0.9120
  },
  {
    id: 3,
    problemId: 5,
    problemTitle: "Merge Sort Implementation",
    problemSlug: "merge-sort-implementation",
    difficulty: "MEDIUM",
    topicName: "Sorting",
    reason: "Progression match: High aptitude in recursion detected. Ideal step to master Divide-and-Conquer algorithms.",
    relevanceScore: 0.8340
  }
];
