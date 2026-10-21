package com.codementor.model;

import jakarta.persistence.*;
import lombok.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "user_topic_performance",
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "topic_id"}))
@Getter @Setter
@NoArgsConstructor @AllArgsConstructor
@Builder
public class UserTopicPerformance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "topic_id", nullable = false)
    private Topic topic;

    @Column(name = "problems_attempted")
    @Builder.Default
    private Integer problemsAttempted = 0;

    @Column(name = "problems_solved")
    @Builder.Default
    private Integer problemsSolved = 0;

    @Column(precision = 5, scale = 2)
    @Builder.Default
    private BigDecimal accuracy = BigDecimal.ZERO;

    @Column(name = "mastery_score", precision = 5, scale = 4)
    @Builder.Default
    private BigDecimal masteryScore = BigDecimal.ZERO;

    @Enumerated(EnumType.STRING)
    @Column(name = "mastery_level")
    @Builder.Default
    private MasteryLevel masteryLevel = MasteryLevel.BEGINNER;

    @Column(name = "last_practiced")
    private LocalDateTime lastPracticed;

    public enum MasteryLevel {
        BEGINNER, INTERMEDIATE, ADVANCED, MASTERED
    }
}
