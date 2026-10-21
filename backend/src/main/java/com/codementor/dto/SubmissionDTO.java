package com.codementor.dto;

import com.codementor.model.Submission.Status;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

public class SubmissionDTO {

    @Data
    public static class SubmitRequest {
        @NotNull(message = "Problem ID is required")
        private Long problemId;

        @NotBlank(message = "Source code is required")
        private String sourceCode;

        @NotBlank(message = "Language is required")
        private String language; // "c", "java", "python"
    }

    @Data
    public static class SubmissionResponse {
        private Long id;
        private Long problemId;
        private String problemTitle;
        private String sourceCode;
        private String language;
        private Status status;
        private Integer passedTestCases;
        private Integer totalTestCases;
        private Integer executionTimeMs;
        private Integer memoryUsedKb;
        private String compilerOutput;
        private String aiReview;
        private LocalDateTime submittedAt;
    }

    @Data
    public static class DashboardStats {
        private Long totalSolved;
        private Long totalSubmissions;
        private BigDecimal acceptanceRate;
        private Integer currentStreak;
        private Integer maxStreak;
        private Map<String, Long> difficultyBreakdown; // EASY: 5, MEDIUM: 3, HARD: 1
    }

    @Data
    public static class TopicPerformanceDTO {
        private Long topicId;
        private String topicName;
        private String topicSlug;
        private String icon;
        private Integer problemsAttempted;
        private Integer problemsSolved;
        private BigDecimal accuracy;
        private BigDecimal masteryScore;
        private String masteryLevel;
    }

    @Data
    public static class ActivityDay {
        private String date;
        private Long count;
    }

    @Data
    public static class RecommendationDTO {
        private Long id;
        private Long problemId;
        private String problemTitle;
        private String problemSlug;
        private String difficulty;
        private String topicName;
        private String reason;
        private BigDecimal relevanceScore;
    }
}
