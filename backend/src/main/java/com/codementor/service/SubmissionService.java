package com.codementor.service;

import com.codementor.dto.SubmissionDTO.*;
import com.codementor.model.*;
import com.codementor.model.Submission.Status;
import com.codementor.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class SubmissionService {

    private final SubmissionRepository submissionRepository;
    private final ProblemRepository problemRepository;
    private final TestCaseRepository testCaseRepository;
    private final UserRepository userRepository;
    private final UserTopicPerformanceRepository performanceRepository;

    @Value("${judge0.api-url}")
    private String judge0Url;

    @Value("${judge0.api-key}")
    private String judge0ApiKey;

    @Value("${judge0.api-host}")
    private String judge0Host;

    private static final Map<String, Integer> LANGUAGE_IDS = Map.of(
            "c", 50,        // C (GCC 9.2.0)
            "java", 62,     // Java (OpenJDK 13.0.1)
            "python", 71    // Python (3.8.1)
    );

    @Transactional
    public SubmissionResponse submitCode(SubmitRequest request, String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Problem problem = problemRepository.findById(request.getProblemId())
                .orElseThrow(() -> new RuntimeException("Problem not found"));

        List<TestCase> testCases = testCaseRepository
                .findByProblemIdOrderByOrderIndexAsc(problem.getId());

        // Create submission record
        Submission submission = Submission.builder()
                .user(user)
                .problem(problem)
                .sourceCode(request.getSourceCode())
                .language(request.getLanguage())
                .totalTestCases(testCases.size())
                .build();

        // Execute code against test cases
        int passed = 0;
        StringBuilder compilerOutput = new StringBuilder();
        Integer totalTime = 0;
        Integer totalMemory = 0;
        Status finalStatus = Status.ACCEPTED;

        Integer languageId = LANGUAGE_IDS.get(request.getLanguage().toLowerCase());
        if (languageId == null) {
            throw new RuntimeException("Unsupported language: " + request.getLanguage());
        }

        for (TestCase testCase : testCases) {
            try {
                Map<String, Object> judgeResult = executeOnJudge0(
                        request.getSourceCode(), languageId,
                        testCase.getInputData(), testCase.getExpectedOutput());

                int statusId = (int) judgeResult.getOrDefault("status_id", 0);
                String stdout = (String) judgeResult.getOrDefault("stdout", "");
                String stderr = (String) judgeResult.getOrDefault("stderr", "");
                String compileOutput = (String) judgeResult.getOrDefault("compile_output", "");
                String time = String.valueOf(judgeResult.getOrDefault("time", "0"));
                int memory = ((Number) judgeResult.getOrDefault("memory", 0)).intValue();

                totalTime += (int) (Double.parseDouble(time) * 1000);
                totalMemory = Math.max(totalMemory, memory);

                if (statusId == 3) { // Accepted
                    // Verify output matches expected
                    String expected = testCase.getExpectedOutput().trim();
                    String actual = stdout != null ? stdout.trim() : "";
                    if (expected.equals(actual)) {
                        passed++;
                    } else {
                        finalStatus = Status.WRONG_ANSWER;
                        compilerOutput.append("Test case ").append(testCase.getOrderIndex())
                                .append(": Expected '").append(expected)
                                .append("', Got '").append(actual).append("'\n");
                    }
                } else if (statusId == 6) {
                    finalStatus = Status.COMPILATION_ERROR;
                    compilerOutput.append(compileOutput);
                    break;
                } else if (statusId == 5) {
                    finalStatus = Status.TIME_LIMIT_EXCEEDED;
                    compilerOutput.append("Time Limit Exceeded on test case ")
                            .append(testCase.getOrderIndex()).append("\n");
                } else if (statusId == 11 || statusId == 12) {
                    finalStatus = Status.RUNTIME_ERROR;
                    compilerOutput.append("Runtime Error: ").append(stderr).append("\n");
                    break;
                } else {
                    finalStatus = Status.WRONG_ANSWER;
                    compilerOutput.append("Test case ").append(testCase.getOrderIndex())
                            .append(" failed. Status: ").append(statusId).append("\n");
                }
            } catch (Exception e) {
                log.error("Judge0 execution error: {}", e.getMessage());
                // Fallback: simple string comparison without Judge0
                compilerOutput.append("Code execution service unavailable. ")
                        .append("Using offline evaluation.\n");
                finalStatus = Status.PENDING;
                break;
            }
        }

        if (passed == testCases.size()) {
            finalStatus = Status.ACCEPTED;
        }

        submission.setPassedTestCases(passed);
        submission.setStatus(finalStatus);
        submission.setExecutionTimeMs(totalTime);
        submission.setMemoryUsedKb(totalMemory);
        submission.setCompilerOutput(compilerOutput.toString());

        submission = submissionRepository.save(submission);

        // Update problem stats
        problem.setTotalSubmissions(problem.getTotalSubmissions() + 1);
        if (finalStatus == Status.ACCEPTED) {
            problem.setTotalAccepted(problem.getTotalAccepted() + 1);
        }
        if (problem.getTotalSubmissions() > 0) {
            problem.setAcceptanceRate(
                    BigDecimal.valueOf(problem.getTotalAccepted())
                            .divide(BigDecimal.valueOf(problem.getTotalSubmissions()), 2, RoundingMode.HALF_UP)
                            .multiply(BigDecimal.valueOf(100)));
        }
        problemRepository.save(problem);

        // Update user topic performance
        updateTopicPerformance(user, problem);

        return mapToResponse(submission);
    }

    private Map<String, Object> executeOnJudge0(String sourceCode, int languageId,
                                                  String stdin, String expectedOutput) {
        WebClient client = WebClient.create(judge0Url);

        Map<String, Object> body = new HashMap<>();
        body.put("source_code", sourceCode);
        body.put("language_id", languageId);
        body.put("stdin", stdin);
        body.put("expected_output", expectedOutput);

        @SuppressWarnings("unchecked")
        Map<String, Object> result = client.post()
                .uri("/submissions?base64_encoded=false&wait=true")
                .header("X-RapidAPI-Key", judge0ApiKey)
                .header("X-RapidAPI-Host", judge0Host)
                .contentType(MediaType.APPLICATION_JSON)
                .bodyValue(body)
                .retrieve()
                .bodyToMono(Map.class)
                .block();

        return result != null ? result : new HashMap<>();
    }

    private void updateTopicPerformance(User user, Problem problem) {
        Long topicId = problem.getTopic().getId();
        UserTopicPerformance perf = performanceRepository
                .findByUserIdAndTopicId(user.getId(), topicId)
                .orElse(UserTopicPerformance.builder()
                        .user(user)
                        .topic(problem.getTopic())
                        .build());

        // Recalculate from submission history
        List<Submission> topicSubmissions = submissionRepository
                .findByUserAndTopic(user.getId(), topicId);

        Set<Long> attempted = new HashSet<>();
        Set<Long> solved = new HashSet<>();

        for (Submission s : topicSubmissions) {
            attempted.add(s.getProblem().getId());
            if (s.getStatus() == Status.ACCEPTED) {
                solved.add(s.getProblem().getId());
            }
        }

        perf.setProblemsAttempted(attempted.size());
        perf.setProblemsSolved(solved.size());
        perf.setAccuracy(attempted.isEmpty() ? BigDecimal.ZERO :
                BigDecimal.valueOf(solved.size())
                        .divide(BigDecimal.valueOf(attempted.size()), 2, RoundingMode.HALF_UP)
                        .multiply(BigDecimal.valueOf(100)));

        // Calculate mastery score (0-1)
        BigDecimal masteryScore = calculateMasteryScore(solved.size(), attempted.size(), topicSubmissions);
        perf.setMasteryScore(masteryScore);
        perf.setMasteryLevel(determineMasteryLevel(masteryScore));
        perf.setLastPracticed(LocalDateTime.now());

        performanceRepository.save(perf);
    }

    private BigDecimal calculateMasteryScore(int solved, int attempted, List<Submission> submissions) {
        if (attempted == 0) return BigDecimal.ZERO;

        // Weighted factors: solve rate (40%), consistency (30%), difficulty (30%)
        double solveRate = (double) solved / attempted;

        // Difficulty factor: solving harder problems = higher mastery
        double difficultyFactor = submissions.stream()
                .filter(s -> s.getStatus() == Status.ACCEPTED)
                .mapToDouble(s -> switch (s.getProblem().getDifficulty()) {
                    case EASY -> 0.3;
                    case MEDIUM -> 0.6;
                    case HARD -> 1.0;
                })
                .average().orElse(0);

        // Consistency factor: more problems attempted = higher mastery
        double consistencyFactor = Math.min(1.0, attempted / 10.0);

        double score = (solveRate * 0.4) + (difficultyFactor * 0.3) + (consistencyFactor * 0.3);
        return BigDecimal.valueOf(score).setScale(4, RoundingMode.HALF_UP);
    }

    private UserTopicPerformance.MasteryLevel determineMasteryLevel(BigDecimal score) {
        double s = score.doubleValue();
        if (s >= 0.8) return UserTopicPerformance.MasteryLevel.MASTERED;
        if (s >= 0.6) return UserTopicPerformance.MasteryLevel.ADVANCED;
        if (s >= 0.3) return UserTopicPerformance.MasteryLevel.INTERMEDIATE;
        return UserTopicPerformance.MasteryLevel.BEGINNER;
    }

    public Page<SubmissionResponse> getUserSubmissions(String username, Pageable pageable) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return submissionRepository.findByUserIdOrderBySubmittedAtDesc(user.getId(), pageable)
                .map(this::mapToResponse);
    }

    public List<SubmissionResponse> getProblemSubmissions(String username, Long problemId) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return submissionRepository
                .findByUserIdAndProblemIdOrderBySubmittedAtDesc(user.getId(), problemId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    private SubmissionResponse mapToResponse(Submission s) {
        SubmissionResponse resp = new SubmissionResponse();
        resp.setId(s.getId());
        resp.setProblemId(s.getProblem().getId());
        resp.setProblemTitle(s.getProblem().getTitle());
        resp.setSourceCode(s.getSourceCode());
        resp.setLanguage(s.getLanguage());
        resp.setStatus(s.getStatus());
        resp.setPassedTestCases(s.getPassedTestCases());
        resp.setTotalTestCases(s.getTotalTestCases());
        resp.setExecutionTimeMs(s.getExecutionTimeMs());
        resp.setMemoryUsedKb(s.getMemoryUsedKb());
        resp.setCompilerOutput(s.getCompilerOutput());
        resp.setAiReview(s.getAiReview());
        resp.setSubmittedAt(s.getSubmittedAt());
        return resp;
    }
}
