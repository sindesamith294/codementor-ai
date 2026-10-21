package com.codementor.controller;

import com.codementor.service.CodeReviewService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/review")
@RequiredArgsConstructor
public class CodeReviewController {

    private final CodeReviewService codeReviewService;

    @PostMapping("/{submissionId}")
    public ResponseEntity<Map<String, Object>> reviewSubmission(
            @PathVariable Long submissionId,
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(codeReviewService.reviewSubmission(
                submissionId, userDetails != null ? userDetails.getUsername() : "anonymous"));
    }
}
