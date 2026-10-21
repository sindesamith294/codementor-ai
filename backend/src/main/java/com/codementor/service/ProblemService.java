package com.codementor.service;

import com.codementor.dto.ProblemDTO.*;
import com.codementor.model.Problem;
import com.codementor.model.Problem.Difficulty;
import com.codementor.model.Submission;
import com.codementor.model.TestCase;
import com.codementor.model.Topic;
import com.codementor.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProblemService {

    private final ProblemRepository problemRepository;
    private final TopicRepository topicRepository;
    private final TestCaseRepository testCaseRepository;
    private final SubmissionRepository submissionRepository;

    public Page<ProblemListItem> getProblems(Long topicId, String difficulty, Long userId, Pageable pageable) {
        Page<Problem> problems;

        if (topicId != null && difficulty != null) {
            problems = problemRepository.findByTopicIdAndDifficulty(
                    topicId, Difficulty.valueOf(difficulty.toUpperCase()), pageable);
        } else if (topicId != null) {
            problems = problemRepository.findByTopicId(topicId, pageable);
        } else if (difficulty != null) {
            problems = problemRepository.findByDifficulty(
                    Difficulty.valueOf(difficulty.toUpperCase()), pageable);
        } else {
            problems = problemRepository.findAll(pageable);
        }

        // Get user's solved/attempted problems for status
        Set<Long> solvedProblemIds = Set.of();
        Set<Long> attemptedProblemIds = Set.of();

        if (userId != null) {
            List<Submission> userSubmissions = submissionRepository
                    .findByUserIdOrderBySubmittedAtDesc(userId, Pageable.unpaged()).getContent();

            solvedProblemIds = userSubmissions.stream()
                    .filter(s -> s.getStatus() == Submission.Status.ACCEPTED)
                    .map(s -> s.getProblem().getId())
                    .collect(Collectors.toSet());

            attemptedProblemIds = userSubmissions.stream()
                    .map(s -> s.getProblem().getId())
                    .collect(Collectors.toSet());
        }

        Set<Long> finalSolvedIds = solvedProblemIds;
        Set<Long> finalAttemptedIds = attemptedProblemIds;

        return problems.map(p -> {
            ProblemListItem item = new ProblemListItem();
            item.setId(p.getId());
            item.setTitle(p.getTitle());
            item.setSlug(p.getSlug());
            item.setDifficulty(p.getDifficulty());
            item.setTopicName(p.getTopic().getName());
            item.setTopicSlug(p.getTopic().getSlug());
            item.setAcceptanceRate(p.getAcceptanceRate());
            item.setTotalSubmissions(p.getTotalSubmissions());

            if (finalSolvedIds.contains(p.getId())) {
                item.setStatus("solved");
            } else if (finalAttemptedIds.contains(p.getId())) {
                item.setStatus("attempted");
            } else {
                item.setStatus("todo");
            }

            return item;
        });
    }

    public ProblemDetail getProblemBySlug(String slug, Long userId) {
        Problem problem = problemRepository.findBySlug(slug)
                .orElseThrow(() -> new RuntimeException("Problem not found: " + slug));

        List<TestCase> sampleCases = testCaseRepository
                .findByProblemIdAndIsSampleTrueOrderByOrderIndexAsc(problem.getId());

        ProblemDetail detail = new ProblemDetail();
        detail.setId(problem.getId());
        detail.setTitle(problem.getTitle());
        detail.setSlug(problem.getSlug());
        detail.setDescription(problem.getDescription());
        detail.setInputFormat(problem.getInputFormat());
        detail.setOutputFormat(problem.getOutputFormat());
        detail.setConstraintsText(problem.getConstraintsText());
        detail.setDifficulty(problem.getDifficulty());
        detail.setTopicName(problem.getTopic().getName());
        detail.setTopicSlug(problem.getTopic().getSlug());
        detail.setStarterCodeC(problem.getStarterCodeC());
        detail.setStarterCodeJava(problem.getStarterCodeJava());
        detail.setStarterCodePython(problem.getStarterCodePython());
        detail.setAcceptanceRate(problem.getAcceptanceRate());
        detail.setTotalSubmissions(problem.getTotalSubmissions());
        detail.setTotalAccepted(problem.getTotalAccepted());

        detail.setSampleTestCases(sampleCases.stream().map(tc -> {
            TestCaseDTO dto = new TestCaseDTO();
            dto.setId(tc.getId());
            dto.setInputData(tc.getInputData());
            dto.setExpectedOutput(tc.getExpectedOutput());
            dto.setExplanation(tc.getExplanation());
            dto.setOrderIndex(tc.getOrderIndex());
            return dto;
        }).collect(Collectors.toList()));

        // Set user status
        if (userId != null) {
            List<Submission> subs = submissionRepository
                    .findByUserIdAndProblemIdOrderBySubmittedAtDesc(userId, problem.getId());
            if (subs.stream().anyMatch(s -> s.getStatus() == Submission.Status.ACCEPTED)) {
                detail.setStatus("solved");
            } else if (!subs.isEmpty()) {
                detail.setStatus("attempted");
            } else {
                detail.setStatus("todo");
            }
        } else {
            detail.setStatus("todo");
        }

        return detail;
    }

    public List<TopicDTO> getAllTopics() {
        List<Topic> topics = topicRepository.findAllByOrderByDisplayOrderAsc();
        return topics.stream().map(t -> {
            TopicDTO dto = new TopicDTO();
            dto.setId(t.getId());
            dto.setName(t.getName());
            dto.setSlug(t.getSlug());
            dto.setDescription(t.getDescription());
            dto.setCategory(t.getCategory());
            dto.setIcon(t.getIcon());
            dto.setProblemCount(t.getProblems() != null ? (long) t.getProblems().size() : 0L);
            return dto;
        }).collect(Collectors.toList());
    }
}
