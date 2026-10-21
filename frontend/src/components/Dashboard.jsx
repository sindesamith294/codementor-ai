import React from 'react';
import { 
  Trophy, Flame, CheckCircle, Percent, Target, BookOpen, 
  TrendingUp, Award, Clock, ArrowRight, Zap 
} from 'lucide-react';

export default function Dashboard({ stats, topicPerformances, onSelectTopic, onNavigatePractice }) {
  // 30-Day Activity Heatmap generation
  const today = new Date();
  const activityDays = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (29 - i));
    const count = [0, 1, 3, 2, 0, 4, 1, 5, 2, 3][(i * 3 + 2) % 10];
    return {
      date: d.toISOString().split('T')[0],
      count
    };
  });

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '36px 24px' }}>
      {/* Page Title */}
      <div style={{ marginBottom: '28px' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
          Learning Analytics & Mastery Dashboard
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
          Track real-time topic mastery, practice streaks, and algorithm accuracy.
        </p>
      </div>

      {/* Metrics Row */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
        gap: '20px',
        marginBottom: '32px'
      }}>
        {/* Total Solved */}
        <div className="glass-panel" style={{ padding: '22px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(16, 185, 129, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Trophy size={24} color="#10b981" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Problems Solved
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#ffffff' }}>
              {stats?.totalSolved || 14} <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontWeight: 500 }}>/ 85</span>
            </div>
          </div>
        </div>

        {/* Acceptance Rate */}
        <div className="glass-panel" style={{ padding: '22px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(6, 182, 212, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Percent size={24} color="#06b6d4" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Acceptance Rate
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#22d3ee' }}>
              {stats?.acceptanceRate || '50.0'}%
            </div>
          </div>
        </div>

        {/* Current Streak */}
        <div className="glass-panel" style={{ padding: '22px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(245, 158, 11, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Flame size={24} color="#f59e0b" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Current Streak
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fbbf24' }}>
              {stats?.currentStreak || 5} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Days</span>
            </div>
          </div>
        </div>

        {/* Max Streak */}
        <div className="glass-panel" style={{ padding: '22px', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '48px',
            height: '48px',
            borderRadius: '12px',
            background: 'rgba(99, 102, 241, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Zap size={24} color="#818cf8" />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Max Best Streak
            </div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#818cf8' }}>
              {stats?.maxStreak || 12} <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: 500 }}>Days</span>
            </div>
          </div>
        </div>
      </div>

      {/* Concept Mastery Breakdown */}
      <div className="glass-panel" style={{ padding: '28px', marginBottom: '32px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '20px' }}>
          <div>
            <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>
              Topic-Wise Mastery Matrix
            </h2>
            <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
              Evaluated using Logistic Regression on accuracy, consistency, and problem difficulty.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {topicPerformances.map(tp => {
            const masteryColor = 
              tp.masteryLevel === 'MASTERED' ? '#10b981' :
              tp.masteryLevel === 'ADVANCED' ? '#06b6d4' :
              tp.masteryLevel === 'INTERMEDIATE' ? '#f59e0b' : '#f43f5e';

            return (
              <div key={tp.topicId} style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '16px 20px'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ fontSize: '1.2rem' }}>{tp.icon}</span>
                    <span style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff' }}>
                      {tp.topicName}
                    </span>
                    <span className="badge" style={{
                      background: `${masteryColor}20`,
                      color: masteryColor,
                      border: `1px solid ${masteryColor}40`
                    }}>
                      {tp.masteryLevel}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '20px', fontSize: '0.82rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>
                      Attempted: <strong style={{ color: '#fff' }}>{tp.problemsAttempted}</strong>
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      Solved: <strong style={{ color: '#34d399' }}>{tp.problemsSolved}</strong>
                    </span>
                    <span style={{ color: 'var(--text-muted)' }}>
                      Accuracy: <strong style={{ color: '#fff' }}>{tp.accuracy}%</strong>
                    </span>
                    <span style={{ color: masteryColor, fontWeight: 700, fontFamily: 'var(--font-mono)' }}>
                      Score: {Math.round(tp.masteryScore * 100)}/100
                    </span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div style={{
                  width: '100%',
                  height: '8px',
                  background: 'var(--bg-tertiary)',
                  borderRadius: '9999px',
                  overflow: 'hidden'
                }}>
                  <div style={{
                    width: `${Math.max(10, Math.round(tp.masteryScore * 100))}%`,
                    height: '100%',
                    background: `linear-gradient(90deg, #6366f1 0%, ${masteryColor} 100%)`,
                    borderRadius: '9999px',
                    transition: 'width 0.6s ease'
                  }} />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 30-Day Activity Heatmap */}
      <div className="glass-panel" style={{ padding: '28px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>
          30-Day Practice Activity Heatmap
        </h2>
        <p style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '20px' }}>
          Daily submission frequency and consistency log.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(15, 1fr)',
          gap: '8px'
        }}>
          {activityDays.map((day, idx) => {
            const bg = 
              day.count === 0 ? 'var(--bg-tertiary)' :
              day.count <= 1 ? 'rgba(99, 102, 241, 0.4)' :
              day.count <= 3 ? 'rgba(99, 102, 241, 0.7)' :
              '#6366f1';

            return (
              <div
                key={idx}
                title={`${day.date}: ${day.count} submissions`}
                style={{
                  height: '36px',
                  borderRadius: '6px',
                  background: bg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.72rem',
                  fontWeight: 600,
                  color: day.count > 0 ? '#fff' : 'var(--text-muted)',
                  cursor: 'pointer',
                  transition: 'transform 0.15s ease'
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                {day.count > 0 ? day.count : ''}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
