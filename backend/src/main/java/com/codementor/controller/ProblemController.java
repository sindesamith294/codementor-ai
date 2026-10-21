package com.codementor.controller;

import com.codementor.dto.ProblemDTO.*;
import com.codementor.model.User;
import com.codementor.repository.UserRepository;
import com.codementor.service.ProblemService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/problems")
@RequiredArgsConstructor
public class ProblemController {

    private final ProblemService problemService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<Page<ProblemListItem>> getProblems(
            @RequestParam(required = false) Long topicId,
            @RequestParam(required = false) String difficulty,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sortBy,
            @AuthenticationPrincipal UserDetails userDetails) {

        Long userId = null;
        if (userDetails != null) {
            userId = userRepository.findByUsername(userDetails.getUsername())
                    .map(User::getId)
                    .orElse(null);
        }

        PageRequest pageRequest = PageRequest.of(page, size, Sort.by(sortBy).ascending());
        return ResponseEntity.ok(problemService.getProblems(topicId, difficulty, userId, pageRequest));
    }

    @GetMapping("/{slug}")
    public ResponseEntity<ProblemDetail> getProblem(
            @PathVariable String slug,
            @AuthenticationPrincipal UserDetails userDetails) {

        Long userId = null;
        if (userDetails != null) {
            userId = userRepository.findByUsername(userDetails.getUsername())
                    .map(User::getId)
                    .orElse(null);
        }

        return ResponseEntity.ok(problemService.getProblemBySlug(slug, userId));
    }

    @GetMapping("/topics")
    public ResponseEntity<List<TopicDTO>> getTopics() {
        return ResponseEntity.ok(problemService.getAllTopics());
    }
}
