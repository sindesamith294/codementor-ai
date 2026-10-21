import React, { useState, useMemo } from 'react';
import { Search, CheckCircle2, Clock, CircleDot, ArrowRight, Sparkles, Filter, Code2, Tag } from 'lucide-react';

export default function ProblemList({ problems, topics, onSelectProblem, onNavigateRecommender }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState('all');

  const filteredProblems = useMemo(() => {
    return problems.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.topicName.toLowerCase().includes(searchQuery.toLowerCase());
      const matchTopic = selectedTopic === 'all' || p.topicSlug === selectedTopic;
      const matchDiff = selectedDifficulty === 'all' || p.difficulty.toLowerCase() === selectedDifficulty.toLowerCase();
      return matchSearch && matchTopic && matchDiff;
    });
  }, [problems, searchQuery, selectedTopic, selectedDifficulty]);

  const solvedCount = problems.filter(p => p.status === 'solved').length;

  return (
    <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '32px 24px' }}>
      {/* Hero / Recommendation Callout */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.15) 0%, rgba(168, 85, 247, 0.12) 100%)',
        border: '1px solid rgba(99, 102, 241, 0.3)',
        borderRadius: 'var(--radius-xl)',
        padding: '24px 28px',
        marginBottom: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <div style={{
            width: '52px',
            height: '52px',
            borderRadius: '14px',
            background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)'
          }}>
            <Sparkles size={28} color="#ffffff" />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#ffffff' }}>
                AI Adaptive Practice Engine Active
              </h2>
              <span className="badge badge-topic">Personalized</span>
            </div>
            <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', maxWidth: '640px' }}>
              Based on your submission history, your mastery in <strong style={{ color: '#fb7185' }}>Linked Lists</strong> and <strong style={{ color: '#fbbf24' }}>Arrays</strong> has been identified as weak concepts. The ML recommender has queued targeted questions for you.
            </p>
          </div>
        </div>
        <button
          onClick={onNavigateRecommender}
          className="btn btn-primary"
          style={{ whiteSpace: 'nowrap', padding: '10px 20px' }}
        >
          View ML Recommendations
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div style={{
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        marginBottom: '20px'
      }}>
        {/* Search */}
        <div style={{
          position: 'relative',
          minWidth: '280px',
          flex: '1'
        }}>
          <Search size={18} color="var(--text-muted)" style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)' }} />
          <input
            type="text"
            placeholder="Search questions by title or concept (e.g. Two Sum, Arrays)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              width: '100%',
              padding: '10px 14px 10px 42px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-primary)',
              fontSize: '0.875rem',
              outline: 'none',
              fontFamily: 'inherit'
            }}
          />
        </div>

        {/* Difficulty Filter */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          {['all', 'easy', 'medium', 'hard'].map(diff => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              style={{
                padding: '7px 14px',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.8rem',
                fontWeight: 600,
                textTransform: 'capitalize',
                cursor: 'pointer',
                background: selectedDifficulty === diff ? 'var(--accent-primary)' : 'var(--bg-secondary)',
                color: selectedDifficulty === diff ? '#ffffff' : 'var(--text-secondary)',
                border: selectedDifficulty === diff ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)',
                transition: 'all 0.15s ease'
              }}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Topic Chips Filter */}
      <div style={{
        display: 'flex',
        gap: '8px',
        overflowX: 'auto',
        paddingBottom: '12px',
        marginBottom: '24px'
      }}>
        <button
          onClick={() => setSelectedTopic('all')}
          style={{
            padding: '6px 14px',
            borderRadius: '9999px',
            fontSize: '0.8rem',
            fontWeight: 600,
            whiteSpace: 'nowrap',
            cursor: 'pointer',
            background: selectedTopic === 'all' ? 'var(--bg-surface)' : 'transparent',
            color: selectedTopic === 'all' ? '#ffffff' : 'var(--text-muted)',
            border: selectedTopic === 'all' ? '1px solid var(--border-medium)' : '1px solid var(--border-subtle)'
          }}
        >
          All Topics ({problems.length})
        </button>
        {topics.map(t => (
          <button
            key={t.slug}
            onClick={() => setSelectedTopic(t.slug)}
            style={{
              padding: '6px 14px',
              borderRadius: '9999px',
              fontSize: '0.8rem',
              fontWeight: 600,
              whiteSpace: 'nowrap',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              background: selectedTopic === t.slug ? 'rgba(99, 102, 241, 0.2)' : 'var(--bg-secondary)',
              color: selectedTopic === t.slug ? '#818cf8' : 'var(--text-secondary)',
              border: selectedTopic === t.slug ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid var(--border-subtle)'
            }}
          >
            <span>{t.icon}</span>
            <span>{t.name}</span>
          </button>
        ))}
      </div>

      {/* Problems Table */}
      <div className="glass-panel" style={{ overflow: 'hidden' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{
              background: 'var(--bg-secondary)',
              borderBottom: '1px solid var(--border-subtle)',
              color: 'var(--text-muted)',
              fontSize: '0.78rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              <th style={{ padding: '14px 18px', width: '50px' }}>Status</th>
              <th style={{ padding: '14px 18px' }}>Title & Problem Description</th>
              <th style={{ padding: '14px 18px', width: '160px' }}>Topic</th>
              <th style={{ padding: '14px 18px', width: '120px' }}>Difficulty</th>
              <th style={{ padding: '14px 18px', width: '130px' }}>Acceptance</th>
              <th style={{ padding: '14px 18px', width: '140px', textAlign: 'right' }}>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredProblems.length === 0 ? (
              <tr>
                <td colSpan="6" style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
                  No coding problems match your filter criteria.
                </td>
              </tr>
            ) : (
              filteredProblems.map((problem, idx) => {
                const isSolved = problem.status === 'solved';
                const isAttempted = problem.status === 'attempted';

                return (
                  <tr
                    key={problem.id}
                    onClick={() => onSelectProblem(problem)}
                    style={{
                      borderBottom: '1px solid var(--border-subtle)',
                      background: idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.015)',
                      cursor: 'pointer',
                      transition: 'background 0.15s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-surface)'}
                    onMouseLeave={(e) => e.currentTarget.style.background = idx % 2 === 0 ? 'transparent' : 'rgba(255, 255, 255, 0.015)'}
                  >
                    {/* Status icon */}
                    <td style={{ padding: '16px 18px' }}>
                      {isSolved ? (
                        <CheckCircle2 size={18} color="#10b981" />
                      ) : isAttempted ? (
                        <Clock size={18} color="#f59e0b" />
                      ) : (
                        <CircleDot size={18} color="var(--text-muted)" opacity={0.4} />
                      )}
                    </td>

                    {/* Title */}
                    <td style={{ padding: '16px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text-primary)' }}>
                          {problem.id}. {problem.title}
                        </span>
                      </div>
                      <p style={{
                        fontSize: '0.78rem',
                        color: 'var(--text-muted)',
                        marginTop: '3px',
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                        maxWidth: '520px'
                      }}>
                        {problem.description.replace(/[#*`]/g, '')}
                      </p>
                    </td>

                    {/* Topic */}
                    <td style={{ padding: '16px 18px' }}>
                      <span className="badge badge-topic">
                        {problem.topicName}
                      </span>
                    </td>

                    {/* Difficulty */}
                    <td style={{ padding: '16px 18px' }}>
                      <span className={`badge badge-${problem.difficulty.toLowerCase()}`}>
                        {problem.difficulty}
                      </span>
                    </td>

                    {/* Acceptance */}
                    <td style={{ padding: '16px 18px', fontSize: '0.85rem', color: 'var(--text-secondary)', fontFamily: 'var(--font-mono)' }}>
                      {problem.acceptanceRate}%
                    </td>

                    {/* Action */}
                    <td style={{ padding: '16px 18px', textAlign: 'right' }}>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProblem(problem);
                        }}
                        className={`btn ${isSolved ? 'btn-secondary' : 'btn-primary'}`}
                        style={{ padding: '6px 14px', fontSize: '0.78rem' }}
                      >
                        {isSolved ? 'Review' : 'Solve'}
                        <ArrowRight size={14} />
                      </button>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
