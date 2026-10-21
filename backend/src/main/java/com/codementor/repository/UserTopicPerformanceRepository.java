package com.codementor.repository;

import com.codementor.model.UserTopicPerformance;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserTopicPerformanceRepository extends JpaRepository<UserTopicPerformance, Long> {

    List<UserTopicPerformance> findByUserId(Long userId);

    Optional<UserTopicPerformance> findByUserIdAndTopicId(Long userId, Long topicId);

    @Query("SELECT utp FROM UserTopicPerformance utp WHERE utp.user.id = :userId " +
           "AND utp.masteryScore < :threshold ORDER BY utp.masteryScore ASC")
    List<UserTopicPerformance> findWeakTopics(@Param("userId") Long userId,
                                               @Param("threshold") java.math.BigDecimal threshold);

    @Query("SELECT utp FROM UserTopicPerformance utp WHERE utp.user.id = :userId " +
           "ORDER BY utp.masteryScore DESC")
    List<UserTopicPerformance> findByUserIdOrderByMasteryScoreDesc(@Param("userId") Long userId);
}
