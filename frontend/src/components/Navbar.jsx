import React from 'react';
import { Code2, Sparkles, BarChart3, Compass, Flame, User, BookOpen } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, user }) {
  return (
    <header style={{
      borderBottom: '1px solid var(--border-subtle)',
      background: 'rgba(10, 13, 20, 0.85)',
      backdropFilter: 'blur(16px)',
      position: 'sticky',
      top: 0,
      zIndex: 50,
      padding: '0 24px',
      height: '64px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    }}>
      {/* Brand */}
      <div 
        onClick={() => setActiveTab('problems')}
        style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}
      >
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366f1 0%, #a855f7 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 0 15px rgba(99, 102, 241, 0.5)'
        }}>
          <Code2 size={22} color="#ffffff" />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontWeight: 800, fontSize: '1.15rem', letterSpacing: '-0.02em', color: '#ffffff' }}>
              CodeMentor<span style={{ color: '#818cf8' }}>AI</span>
            </span>
            <span style={{
              background: 'rgba(99, 102, 241, 0.2)',
              color: '#818cf8',
              fontSize: '0.65rem',
              fontWeight: 700,
              padding: '2px 6px',
              borderRadius: '4px',
              border: '1px solid rgba(99, 102, 241, 0.4)'
            }}>
              LEETCODE + ML
            </span>
          </div>
          <p style={{ fontSize: '0.72rem', color: 'var(--text-muted)', marginTop: '-2px' }}>
            Personalized Practice & Code Review
          </p>
        </div>
      </div>

      {/* Navigation tabs */}
      <nav style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <button
          onClick={() => setActiveTab('problems')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            background: activeTab === 'problems' || activeTab === 'workspace' ? 'var(--bg-surface)' : 'transparent',
            color: activeTab === 'problems' || activeTab === 'workspace' ? '#ffffff' : 'var(--text-secondary)',
            border: activeTab === 'problems' || activeTab === 'workspace' ? '1px solid var(--border-medium)' : '1px solid transparent',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          <BookOpen size={16} />
          Problems
        </button>

        <button
          onClick={() => setActiveTab('recommender')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            background: activeTab === 'recommender' ? 'rgba(99, 102, 241, 0.2)' : 'transparent',
            color: activeTab === 'recommender' ? '#818cf8' : 'var(--text-secondary)',
            border: activeTab === 'recommender' ? '1px solid rgba(99, 102, 241, 0.4)' : '1px solid transparent',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          <Sparkles size={16} color="#818cf8" />
          ML Recommender
          <span style={{
            fontSize: '0.65rem',
            background: '#6366f1',
            color: '#ffffff',
            padding: '1px 5px',
            borderRadius: '4px',
            fontWeight: 700
          }}>
            AI
          </span>
        </button>

        <button
          onClick={() => setActiveTab('dashboard')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '8px 16px',
            borderRadius: 'var(--radius-md)',
            background: activeTab === 'dashboard' ? 'var(--bg-surface)' : 'transparent',
            color: activeTab === 'dashboard' ? '#ffffff' : 'var(--text-secondary)',
            border: activeTab === 'dashboard' ? '1px solid var(--border-medium)' : '1px solid transparent',
            fontWeight: 600,
            fontSize: '0.875rem',
            cursor: 'pointer',
            transition: 'all 0.15s ease'
          }}
        >
          <BarChart3 size={16} />
          Analytics Dashboard
        </button>
      </nav>

      {/* Right User Bar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
        {/* Streak Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          background: 'rgba(245, 158, 11, 0.12)',
          border: '1px solid rgba(245, 158, 11, 0.3)',
          padding: '5px 12px',
          borderRadius: '9999px',
          fontSize: '0.82rem',
          fontWeight: 700,
          color: '#fbbf24'
        }}>
          <Flame size={16} color="#f59e0b" fill="#f59e0b" />
          <span>{user?.currentStreak || 5} Day Streak</span>
        </div>

        {/* User profile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '10px',
          padding: '4px 10px',
          borderRadius: 'var(--radius-md)',
          background: 'var(--bg-secondary)',
          border: '1px solid var(--border-subtle)'
        }}>
          <div style={{
            width: '30px',
            height: '30px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #06b6d4 0%, #3b82f6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: 700,
            fontSize: '0.8rem',
            color: '#fff'
          }}>
            {user?.fullName ? user.fullName[0] : 'A'}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={{ fontSize: '0.82rem', fontWeight: 600, color: 'var(--text-primary)' }}>
              {user?.username || 'alex_coder'}
            </span>
            <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
              {user?.totalSolved || 14} Solved
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
