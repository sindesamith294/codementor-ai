package com.codementor.repository;

import com.codementor.model.Recommendation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RecommendationRepository extends JpaRepository<Recommendation, Long> {

    List<Recommendation> findByUserIdAndIsCompletedFalseOrderByRelevanceScoreDesc(Long userId);

    List<Recommendation> findByUserIdOrderByCreatedAtDesc(Long userId);

    void deleteByUserId(Long userId);

    long countByUserIdAndIsCompletedFalse(Long userId);
}
