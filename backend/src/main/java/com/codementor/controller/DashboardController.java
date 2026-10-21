package com.codementor.controller;

import com.codementor.dto.SubmissionDTO.*;
import com.codementor.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/stats")
    public ResponseEntity<DashboardStats> getStats(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(dashboardService.getStats(userDetails.getUsername()));
    }

    @GetMapping("/topic-performance")
    public ResponseEntity<List<TopicPerformanceDTO>> getTopicPerformance(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(dashboardService.getTopicPerformance(userDetails.getUsername()));
    }

    @GetMapping("/activity")
    public ResponseEntity<List<ActivityDay>> getActivity(
            @RequestParam(defaultValue = "30") int days,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(dashboardService.getActivity(userDetails.getUsername(), days));
    }

    @GetMapping("/weak-topics")
    public ResponseEntity<List<TopicPerformanceDTO>> getWeakTopics(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(dashboardService.getWeakTopics(userDetails.getUsername()));
    }
}
