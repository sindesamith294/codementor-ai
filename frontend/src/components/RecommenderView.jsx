import React, { useState } from 'react';
import { Sparkles, ArrowRight, Brain, Target, RefreshCw, CheckCircle2, TrendingUp, Info } from 'lucide-react';

export default function RecommenderView({ recommendations, weakTopics, onSelectProblem, onRefresh }) {
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await onRefresh();
    setTimeout(() => setIsRefreshing(false), 600);
  };

  return (
    <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '36px 24px' }}>
      {/* Top Banner */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        marginBottom: '32px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
            <span className="badge badge-topic">Machine Learning Engine</span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>TF-IDF + Cosine Similarity</span>
          </div>
          <h1 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#ffffff', letterSpacing: '-0.02em' }}>
            Personalized Practice Recommendations
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: '4px' }}>
            Targeted problem suggestions computed dynamically based on your weak concepts, attempt history, and algorithm affinity.
          </p>
        </div>

        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="btn btn-secondary"
          style={{ padding: '10px 18px', display: 'flex', alignItems: 'center', gap: '8px' }}
        >
          <RefreshCw size={16} className={isRefreshing ? 'animate-spin' : ''} />
          {isRefreshing ? 'Recomputing...' : 'Recompute ML Model'}
        </button>
      </div>

      {/* Weak Concepts Card Callout */}
      <div className="glass-panel" style={{
        padding: '24px',
        marginBottom: '32px',
        borderLeft: '4px solid #f43f5e',
        background: 'rgba(244, 63, 94, 0.05)'
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            background: 'rgba(244, 63, 94, 0.15)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0
          }}>
            <Target size={22} color="#fb7185" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff', marginBottom: '6px' }}>
              Weak Programming Concepts Detected
            </h3>
            <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
              Your accuracy in the following topics falls below the 60% mastery threshold. The recommendation engine has weighted these topics higher to accelerate your learning curve:
            </p>

            <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-medium)',
                borderRadius: '8px',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{ fontSize: '1.1rem' }}>🔗</span>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff' }}>Linked Lists</div>
                  <div style={{ fontSize: '0.72rem', color: '#fb7185' }}>25.0% Accuracy • Beginner Mastery</div>
                </div>
              </div>

              <div style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-medium)',
                borderRadius: '8px',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{ fontSize: '1.1rem' }}>🧩</span>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff' }}>Dynamic Programming</div>
                  <div style={{ fontSize: '0.72rem', color: '#fb7185' }}>20.0% Accuracy • Beginner Mastery</div>
                </div>
              </div>

              <div style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border-medium)',
                borderRadius: '8px',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}>
                <span style={{ fontSize: '1.1rem' }}>📊</span>
                <div>
                  <div style={{ fontSize: '0.82rem', fontWeight: 700, color: '#ffffff' }}>Arrays & Two Pointers</div>
                  <div style={{ fontSize: '0.72rem', color: '#fbbf24' }}>50.0% Accuracy • Intermediate Mastery</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recommended Problems Queue */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '40px' }}>
        <h2 style={{ fontSize: '1.2rem', fontWeight: 700, color: '#ffffff' }}>
          Queued Problem Suggestions
        </h2>

        {recommendations.map((rec, idx) => (
          <div
            key={rec.id}
            className="glass-panel"
            style={{
              padding: '20px 24px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              transition: 'all 0.2s ease',
              border: '1px solid var(--border-subtle)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--accent-primary)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-subtle)';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flex: 1 }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: idx === 0 ? 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)' : 'var(--bg-surface)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontWeight: 800,
                fontSize: '0.9rem',
                color: '#ffffff',
                flexShrink: 0
              }}>
                #{idx + 1}
              </div>

              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
                  <h3 style={{ fontSize: '1.05rem', fontWeight: 700, color: '#ffffff' }}>
                    {rec.problemTitle}
                  </h3>
                  <span className={`badge badge-${rec.difficulty.toLowerCase()}`}>
                    {rec.difficulty}
                  </span>
                  <span className="badge badge-topic">
                    {rec.topicName}
                  </span>
                </div>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', maxWidth: '640px' }}>
                  {rec.reason}
                </p>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
              <div style={{ textAlign: 'right' }}>
                <span style={{ fontSize: '0.72rem', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', fontWeight: 700 }}>
                  Relevance Match
                </span>
                <span style={{
                  fontSize: '1.1rem',
                  fontWeight: 800,
                  color: '#34d399',
                  fontFamily: 'var(--font-mono)'
                }}>
                  {Math.round(rec.relevanceScore * 100)}%
                </span>
              </div>

              <button
                onClick={() => onSelectProblem({ slug: rec.problemSlug, id: rec.problemId })}
                className="btn btn-primary"
                style={{ padding: '8px 18px', whiteSpace: 'nowrap' }}
              >
                Solve Problem
                <ArrowRight size={15} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* How it Works / Resume Showcase section */}
      <div style={{
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border-subtle)',
        borderRadius: 'var(--radius-lg)',
        padding: '24px 28px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
          <Brain size={20} color="#818cf8" />
          <h3 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>
            Behind the Architecture: How the ML Engine Works
          </h3>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '18px', marginTop: '14px' }}>
          <div style={{ background: 'var(--bg-primary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#38bdf8', marginBottom: '6px' }}>
              1. TF-IDF & Cosine Similarity
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              Problem descriptions, algorithm tags, and constraints are tokenized using Scikit-Learn TF-IDF to create high-dimensional feature vectors and measure textual similarity across challenges.
            </p>
          </div>
          <div style={{ background: 'var(--bg-primary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#818cf8', marginBottom: '6px' }}>
              2. Content-Based Weak Topic Ranking
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              User error logs and failed testcases trigger topic performance weights, prioritizing unattempted questions from low-accuracy concepts (e.g. mastery score &lt; 0.6).
            </p>
          </div>
          <div style={{ background: 'var(--bg-primary)', padding: '16px', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
            <h4 style={{ fontSize: '0.85rem', fontWeight: 700, color: '#34d399', marginBottom: '6px' }}>
              3. Topic Mastery Classification
            </h4>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', lineHeight: '1.5' }}>
              A trained multi-class logistic regression model predicts whether a student is at Beginner, Intermediate, Advanced, or Mastered proficiency on each data structure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
