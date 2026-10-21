package com.codementor.service;

import com.codementor.model.Problem;
import com.codementor.model.Submission;
import com.codementor.repository.SubmissionRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class CodeReviewService {

    private final SubmissionRepository submissionRepository;

    public Map<String, Object> reviewSubmission(Long submissionId, String username) {
        Submission submission = submissionRepository.findById(submissionId)
                .orElseThrow(() -> new RuntimeException("Submission not found"));

        Problem problem = submission.getProblem();
        String code = submission.getSourceCode();
        String lang = submission.getLanguage().toLowerCase();

        // Perform Intelligent Static Code Analysis & Mentor Evaluation
        List<String> strengths = new ArrayList<>();
        List<String> edgeCases = new ArrayList<>();
        List<String> optimizations = new ArrayList<>();
        List<String> hints = new ArrayList<>();

        String estimatedTimeComplexity = "O(N)";
        String estimatedSpaceComplexity = "O(1)";

        // Code complexity heuristic analysis
        int nestedLoops = countNestedLoops(code);
        if (nestedLoops >= 2) {
            estimatedTimeComplexity = "O(N²)";
            optimizations.add("Detected quadratic O(N²) time complexity due to nested loop structure. Consider using a Hash Map or Two-Pointer technique to reduce to O(N).");
        } else if (code.contains("sort(") || code.contains("Arrays.sort") || code.contains(".sort(")) {
            estimatedTimeComplexity = "O(N log N)";
            strengths.add("Using sorting as a preprocessing step simplifies two-pointer searches.");
        }

        if (code.contains("HashMap") || code.contains("dict()") || code.contains("{}") || code.contains("new int[") || code.contains("vector")) {
            estimatedSpaceComplexity = "O(N)";
            strengths.add("Utilizing auxiliary memory appropriately for fast lookups.");
        }

        // Language specific and problem specific edge cases check
        if (lang.equals("java")) {
            if (code.contains(".equals(") || code.contains("Objects.equals")) {
                strengths.add("Good practice: comparing object values using .equals() instead of ==");
            }
            if (code.contains("int ") && (problem.getTitle().toLowerCase().contains("sum") || problem.getTitle().toLowerCase().contains("water"))) {
                edgeCases.add("Check for 32-bit Integer overflow if inputs are large. Consider `long` if values exceed 2 * 10^9.");
            }
        } else if (lang.equals("python")) {
            if (code.contains("enumerate(")) {
                strengths.add("Pythonic approach: using `enumerate()` for clean index-value iteration.");
            }
            if (!code.contains("if not ") && !code.contains("len(") && !code.contains("if len")) {
                edgeCases.add("Ensure handling of empty collections or None inputs at the start of your function.");
            }
        } else if (lang.equals("c")) {
            if (code.contains("malloc(") && !code.contains("free(")) {
                edgeCases.add("Dynamic memory allocated via malloc; ensure proper deallocation or caller contract to avoid memory leaks.");
            }
        }

        // Universal Edge Cases
        edgeCases.add("Boundary condition: single element array or array of size 2.");
        edgeCases.add("Duplicate numbers or negative value handling.");

        // Pedagogical Hints
        hints.add("Think about what data structure offers O(1) lookup time when checking for target complements.");
        hints.add("Can you trade a little space memory (O(N)) to dramatically cut down time complexity?");

        String summary;
        if (submission.getStatus() == Submission.Status.ACCEPTED) {
            summary = "Great job! Your solution passed all test cases. Now focus on optimizing memory efficiency and making variable names self-documenting.";
        } else if (submission.getStatus() == Submission.Status.TIME_LIMIT_EXCEEDED) {
            summary = "Time limit exceeded. Your current logic requires too many iterations. Try replacing brute-force nested loops with a hash map lookup.";
        } else if (submission.getStatus() == Submission.Status.WRONG_ANSWER) {
            summary = "Logic error detected on specific test scenarios. Verify boundary indexes and test whether duplicate inputs cause unexpected outcomes.";
        } else {
            summary = "Compilation or syntax issue. Check compiler diagnostic messages below for line numbers and exact type mismatches.";
        }

        // Save AI Review to Submission for future reference
        submission.setAiReview(summary);
        submissionRepository.save(submission);

        return Map.of(
                "submissionId", submissionId,
                "problemTitle", problem.getTitle(),
                "status", submission.getStatus().name(),
                "timeComplexity", estimatedTimeComplexity,
                "spaceComplexity", estimatedSpaceComplexity,
                "summary", summary,
                "strengths", strengths,
                "edgeCases", edgeCases,
                "optimizations", optimizations,
                "hints", hints,
                "compilerOutput", submission.getCompilerOutput() != null ? submission.getCompilerOutput() : ""
        );
    }

    private int countNestedLoops(String code) {
        int maxDepth = 0;
        int currentDepth = 0;
        String[] lines = code.split("\n");
        for (String line : lines) {
            String trimmed = line.trim();
            if (trimmed.startsWith("for ") || trimmed.startsWith("for(") ||
                trimmed.startsWith("while ") || trimmed.startsWith("while(")) {
                currentDepth++;
                if (currentDepth > maxDepth) {
                    maxDepth = currentDepth;
                }
            }
            if (trimmed.endsWith("}") || trimmed.equals("}")) {
                if (currentDepth > 0) currentDepth--;
            }
        }
        return maxDepth;
    }
}
