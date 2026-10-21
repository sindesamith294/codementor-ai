package com.codementor.service;

import com.codementor.dto.SubmissionDTO.*;
import com.codementor.model.Submission;
import com.codementor.model.User;
import com.codementor.model.UserTopicPerformance;
import com.codementor.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserRepository userRepository;
    private final SubmissionRepository submissionRepository;
    private final UserTopicPerformanceRepository performanceRepository;

    public DashboardStats getStats(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DashboardStats stats = new DashboardStats();

        long totalSubs = submissionRepository.countByUserId(user.getId());
        long totalAccepted = submissionRepository.countAcceptedByUserId(user.getId());
        long distinctSolved = submissionRepository.countDistinctAcceptedProblemsByUserId(user.getId());

        stats.setTotalSolved(distinctSolved);
        stats.setTotalSubmissions(totalSubs);
        stats.setAcceptanceRate(totalSubs > 0 ?
                BigDecimal.valueOf(totalAccepted)
                        .divide(BigDecimal.valueOf(totalSubs), 2, RoundingMode.HALF_UP)
                        .multiply(BigDecimal.valueOf(100)) :
                BigDecimal.ZERO);
        stats.setCurrentStreak(user.getCurrentStreak());
        stats.setMaxStreak(user.getMaxStreak());

        // Difficulty breakdown from accepted submissions
        Map<String, Long> diffBreakdown = new LinkedHashMap<>();
        diffBreakdown.put("EASY", 0L);
        diffBreakdown.put("MEDIUM", 0L);
        diffBreakdown.put("HARD", 0L);
        // This would need a custom query; simplified version
        stats.setDifficultyBreakdown(diffBreakdown);

        return stats;
    }

    public List<TopicPerformanceDTO> getTopicPerformance(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<UserTopicPerformance> performances = performanceRepository
                .findByUserIdOrderByMasteryScoreDesc(user.getId());

        return performances.stream().map(p -> {
            TopicPerformanceDTO dto = new TopicPerformanceDTO();
            dto.setTopicId(p.getTopic().getId());
            dto.setTopicName(p.getTopic().getName());
            dto.setTopicSlug(p.getTopic().getSlug());
            dto.setIcon(p.getTopic().getIcon());
            dto.setProblemsAttempted(p.getProblemsAttempted());
            dto.setProblemsSolved(p.getProblemsSolved());
            dto.setAccuracy(p.getAccuracy());
            dto.setMasteryScore(p.getMasteryScore());
            dto.setMasteryLevel(p.getMasteryLevel().name());
            return dto;
        }).collect(Collectors.toList());
    }

    public List<ActivityDay> getActivity(String username, int days) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        LocalDateTime since = LocalDateTime.now().minusDays(days);
        List<Object[]> activity = submissionRepository
                .getActivityByUser(user.getId(), since);

        return activity.stream().map(row -> {
            ActivityDay day = new ActivityDay();
            day.setDate(row[0].toString());
            day.setCount(((Number) row[1]).longValue());
            return day;
        }).collect(Collectors.toList());
    }

    public List<TopicPerformanceDTO> getWeakTopics(String username) {
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new RuntimeException("User not found"));

        List<UserTopicPerformance> weakTopics = performanceRepository
                .findWeakTopics(user.getId(), new BigDecimal("0.6000"));

        return weakTopics.stream().map(p -> {
            TopicPerformanceDTO dto = new TopicPerformanceDTO();
            dto.setTopicId(p.getTopic().getId());
            dto.setTopicName(p.getTopic().getName());
            dto.setTopicSlug(p.getTopic().getSlug());
            dto.setIcon(p.getTopic().getIcon());
            dto.setProblemsAttempted(p.getProblemsAttempted());
            dto.setProblemsSolved(p.getProblemsSolved());
            dto.setAccuracy(p.getAccuracy());
            dto.setMasteryScore(p.getMasteryScore());
            dto.setMasteryLevel(p.getMasteryLevel().name());
            return dto;
        }).collect(Collectors.toList());
    }
}
