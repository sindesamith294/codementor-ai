package com.codementor.repository;

import com.codementor.model.Problem;
import com.codementor.model.Problem.Difficulty;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProblemRepository extends JpaRepository<Problem, Long> {

    Optional<Problem> findBySlug(String slug);

    Page<Problem> findByDifficulty(Difficulty difficulty, Pageable pageable);

    Page<Problem> findByTopicId(Long topicId, Pageable pageable);

    Page<Problem> findByTopicIdAndDifficulty(Long topicId, Difficulty difficulty, Pageable pageable);

    @Query("SELECT p FROM Problem p WHERE p.topic.slug = :topicSlug")
    Page<Problem> findByTopicSlug(@Param("topicSlug") String topicSlug, Pageable pageable);

    @Query("SELECT p FROM Problem p WHERE p.id NOT IN " +
           "(SELECT s.problem.id FROM Submission s WHERE s.user.id = :userId AND s.status = 'ACCEPTED')")
    List<Problem> findUnsolvedByUser(@Param("userId") Long userId);

    @Query("SELECT COUNT(DISTINCT p.id) FROM Problem p " +
           "JOIN Submission s ON s.problem.id = p.id " +
           "WHERE s.user.id = :userId AND s.status = 'ACCEPTED'")
    long countSolvedByUser(@Param("userId") Long userId);

    @Query("SELECT p.difficulty, COUNT(p) FROM Problem p GROUP BY p.difficulty")
    List<Object[]> countByDifficulty();
}
