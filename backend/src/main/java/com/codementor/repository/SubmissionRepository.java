package com.codementor.repository;

import com.codementor.model.Submission;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface SubmissionRepository extends JpaRepository<Submission, Long> {

    Page<Submission> findByUserIdOrderBySubmittedAtDesc(Long userId, Pageable pageable);

    List<Submission> findByUserIdAndProblemIdOrderBySubmittedAtDesc(Long userId, Long problemId);

    @Query("SELECT COUNT(s) FROM Submission s WHERE s.user.id = :userId")
    long countByUserId(@Param("userId") Long userId);

    @Query("SELECT COUNT(s) FROM Submission s WHERE s.user.id = :userId AND s.status = 'ACCEPTED'")
    long countAcceptedByUserId(@Param("userId") Long userId);

    @Query("SELECT COUNT(DISTINCT s.problem.id) FROM Submission s " +
           "WHERE s.user.id = :userId AND s.status = 'ACCEPTED'")
    long countDistinctAcceptedProblemsByUserId(@Param("userId") Long userId);

    @Query("SELECT CAST(s.submittedAt AS date), COUNT(s) FROM Submission s " +
           "WHERE s.user.id = :userId AND s.submittedAt >= :since " +
           "GROUP BY CAST(s.submittedAt AS date) ORDER BY CAST(s.submittedAt AS date)")
    List<Object[]> getActivityByUser(@Param("userId") Long userId, @Param("since") LocalDateTime since);

    @Query("SELECT s.problem.topic.id, s.status, COUNT(s) FROM Submission s " +
           "WHERE s.user.id = :userId GROUP BY s.problem.topic.id, s.status")
    List<Object[]> getTopicWiseStats(@Param("userId") Long userId);

    @Query("SELECT s FROM Submission s WHERE s.user.id = :userId " +
           "AND s.problem.topic.id = :topicId ORDER BY s.submittedAt DESC")
    List<Submission> findByUserAndTopic(@Param("userId") Long userId, @Param("topicId") Long topicId);
}
