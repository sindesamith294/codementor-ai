package com.codementor.dto;

import com.codementor.model.Problem.Difficulty;
import lombok.Data;

import java.math.BigDecimal;
import java.util.List;

public class ProblemDTO {

    @Data
    public static class ProblemListItem {
        private Long id;
        private String title;
        private String slug;
        private Difficulty difficulty;
        private String topicName;
        private String topicSlug;
        private BigDecimal acceptanceRate;
        private Integer totalSubmissions;
        private String status; // "solved", "attempted", "todo"
    }

    @Data
    public static class ProblemDetail {
        private Long id;
        private String title;
        private String slug;
        private String description;
        private String inputFormat;
        private String outputFormat;
        private String constraintsText;
        private Difficulty difficulty;
        private String topicName;
        private String topicSlug;
        private String starterCodeC;
        private String starterCodeJava;
        private String starterCodePython;
        private BigDecimal acceptanceRate;
        private Integer totalSubmissions;
        private Integer totalAccepted;
        private List<TestCaseDTO> sampleTestCases;
        private String status;
    }

    @Data
    public static class TestCaseDTO {
        private Long id;
        private String inputData;
        private String expectedOutput;
        private String explanation;
        private Integer orderIndex;
    }

    @Data
    public static class TopicDTO {
        private Long id;
        private String name;
        private String slug;
        private String description;
        private String category;
        private String icon;
        private Long problemCount;
    }
}
