package com.codementor.service;

import com.codementor.dto.SubmissionDTO.RecommendationDTO;
import com.codementor.model.*;
import com.codementor.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.reactive.function.client.WebClient;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class RecommendationService {

    private final RecommendationRepository recommendationRepository;
    private final ProblemRepository problemRepository;
    private final UserRepository userRepository;
    private final UserTopicPerformanceRepository performanceRepository;

    @Value("${ml-service.url:http://localhost:8000}")
    private String mlServiceUrl;

    public List<RecommendationDTO> getRecommendations(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<Recommendation> activeRecs = recommendationRepository
                .findByUserIdAndIsCompletedFalseOrderByRelevanceScoreDesc(user.getId());

        if (activeRecs.isEmpty()) {
            refreshRecommendations(username);
            activeRecs = recommendationRepository
                    .findByUserIdAndIsCompletedFalseOrderByRelevanceScoreDesc(user.getId());
        }

        return activeRecs.stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    @Transactional
    public List<RecommendationDTO> refreshRecommendations(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // Clear previous recommendations
        recommendationRepository.deleteByUserId(user.getId());

        List<Recommendation> newRecs = new ArrayList<>();

        // Try getting recommendations from ML service first
        try {
            WebClient webClient = WebClient.builder()
                    .baseUrl(mlServiceUrl)
                    .build();

            Map<String, Object> payload = Map.of(
                    "user_id", user.getId(),
                    "top_n", 5
            );

            List<Map<String, Object>> mlResult = webClient.post()
                    .uri("/recommend")
                    .contentType(MediaType.APPLICATION_JSON)
                    .bodyValue(payload)
                    .retrieve()
                    .bodyToMono(new ParameterizedTypeReference<List<Map<String, Object>>>() {})
                    .block();

            if (mlResult != null && !mlResult.isEmpty()) {
                for (Map<String, Object> item : mlResult) {
                    Long problemId = ((Number) item.get("problem_id")).longValue();
                    String reason = (String) item.get("reason");
                    double score = ((Number) item.get("score")).doubleValue();

                    Problem problem = problemRepository.findById(problemId).orElse(null);
                    if (problem != null) {
                        Recommendation rec = Recommendation.builder()
                                .user(user)
                                .problem(problem)
                                .reason(reason)
                                .relevanceScore(BigDecimal.valueOf(score).setScale(4, RoundingMode.HALF_UP))
                                .isCompleted(false)
                                .build();
                        newRecs.add(rec);
                    }
                }
            }
        } catch (Exception e) {
            log.warn("ML Service unavailable or failed, generating rule-based recommendations: {}", e.getMessage());
        }

        // Fallback: If ML service returned nothing or is offline, generate content & performance based recommendations
        if (newRecs.isEmpty()) {
            newRecs = generateHeuristicRecommendations(user);
        }

        recommendationRepository.saveAll(newRecs);
        return newRecs.stream().map(this::mapToDTO).collect(Collectors.toList());
    }

    private List<Recommendation> generateHeuristicRecommendations(User user) {
        List<Recommendation> recs = new ArrayList<>();
        List<Problem> unsolved = problemRepository.findUnsolvedByUser(user.getId());
        if (unsolved.isEmpty()) {
            unsolved = problemRepository.findAll();
        }

        // 1. Identify weak topics (mastery < 0.6)
        List<UserTopicPerformance> weakTopics = performanceRepository
                .findWeakTopics(user.getId(), new BigDecimal("0.6000"));

        Set<Long> weakTopicIds = weakTopics.stream()
                .map(wt -> wt.getTopic().getId())
                .collect(Collectors.toSet());

        // Prioritize problems from weak topics
        for (Problem p : unsolved) {
            if (recs.size() >= 5) break;

            if (weakTopicIds.contains(p.getTopic().getId())) {
                recs.add(Recommendation.builder()
                        .user(user)
                        .problem(p)
                        .reason("Targeted practice for weak concept: " + p.getTopic().getName() + " (Focus on mastery improvement)")
                        .relevanceScore(new BigDecimal("0.9200"))
                        .isCompleted(false)
                        .build());
            }
        }

        // Fill remaining with appropriate difficulty progression
        for (Problem p : unsolved) {
            if (recs.size() >= 5) break;
            boolean alreadyAdded = recs.stream().anyMatch(r -> r.getProblem().getId().equals(p.getId()));
            if (!alreadyAdded) {
                String reason = p.getDifficulty() == Problem.Difficulty.EASY
                        ? "Foundational problem in " + p.getTopic().getName() + " to build speed and accuracy"
                        : "Recommended for progressive skill level in " + p.getTopic().getName();

                BigDecimal score = p.getDifficulty() == Problem.Difficulty.EASY
                        ? new BigDecimal("0.8500")
                        : new BigDecimal("0.7800");

                recs.add(Recommendation.builder()
                        .user(user)
                        .problem(p)
                        .reason(reason)
                        .relevanceScore(score)
                        .isCompleted(false)
                        .build());
            }
        }

        return recs;
    }

    private RecommendationDTO mapToDTO(Recommendation r) {
        RecommendationDTO dto = new RecommendationDTO();
        dto.setId(r.getId());
        dto.setProblemId(r.getProblem().getId());
        dto.setProblemTitle(r.getProblem().getTitle());
        dto.setProblemSlug(r.getProblem().getSlug());
        dto.setDifficulty(r.getProblem().getDifficulty().name());
        dto.setTopicName(r.getProblem().getTopic().getName());
        dto.setReason(r.getReason());
        dto.setRelevanceScore(r.getRelevanceScore());
        return dto;
    }
}
