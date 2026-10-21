package com.codementor.controller;

import com.codementor.dto.SubmissionDTO.RecommendationDTO;
import com.codementor.service.RecommendationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/recommendations")
@RequiredArgsConstructor
public class RecommendationController {

    private final RecommendationService recommendationService;

    @GetMapping
    public ResponseEntity<List<RecommendationDTO>> getRecommendations(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(recommendationService.getRecommendations(userDetails.getUsername()));
    }

    @PostMapping("/refresh")
    public ResponseEntity<List<RecommendationDTO>> refreshRecommendations(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(recommendationService.refreshRecommendations(userDetails.getUsername()));
    }
}
