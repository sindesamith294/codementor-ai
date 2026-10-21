import React, { useState, useEffect } from 'react';
import { 
  Play, Send, RotateCcw, Sparkles, CheckCircle2, XCircle, 
  Clock, Cpu, ArrowLeft, Terminal, FileCode, Check, AlertTriangle, BookOpen
} from 'lucide-react';
import AICodeReviewModal from './AICodeReviewModal';
import { api } from '../services/api';

export default function CodeWorkspace({ problem, onBack, onCompleteProblem }) {
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState('');
  const [activeLeftTab, setActiveLeftTab] = useState('description'); // 'description' | 'editorial' | 'submissions'
  const [testResult, setTestResult] = useState(null);
  const [isExecuting, setIsExecuting] = useState(false);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewData, setReviewData] = useState(null);
  const [selectedTestCaseIdx, setSelectedTestCaseIdx] = useState(0);

  // Synchronize starter code on problem or language change
  useEffect(() => {
    if (!problem) return;
    if (language === 'python') {
      setCode(problem.starterCodePython || '# Write your Python solution here\n');
    } else if (language === 'java') {
      setCode(problem.starterCodeJava || '// Write your Java solution here\n');
    } else if (language === 'c') {
      setCode(problem.starterCodeC || '// Write your C solution here\n');
    }
    setTestResult(null);
  }, [problem, language]);

  const handleResetCode = () => {
    if (language === 'python') setCode(problem.starterCodePython || '');
    else if (language === 'java') setCode(problem.starterCodeJava || '');
    else if (language === 'c') setCode(problem.starterCodeC || '');
  };

  const handleRunTests = async () => {
    setIsExecuting(true);
    setTestResult(null);
    try {
      const result = await api.submitCode({
        problemId: problem.id,
        sourceCode: code,
        language
      });
      setTestResult(result);
    } catch (e) {
      console.error(e);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleSubmit = async () => {
    setIsExecuting(true);
    try {
      const result = await api.submitCode({
        problemId: problem.id,
        sourceCode: code,
        language
      });
      setTestResult(result);
      if (result.status === 'ACCEPTED') {
        if (onCompleteProblem) onCompleteProblem(problem.id);
      }
      // Automatically request AI Code Review upon submission
      const review = await api.getAiReview(result.id);
      setReviewData(review);
      setShowReviewModal(true);
    } catch (e) {
      console.error(e);
    } finally {
      setIsExecuting(false);
    }
  };

  const handleAskMentor = async () => {
    setIsExecuting(true);
    try {
      const review = await api.getAiReview(problem.id);
      setReviewData(review);
      setShowReviewModal(true);
    } catch (e) {
      console.error(e);
    } finally {
      setIsExecuting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: 'calc(100vh - 64px)', overflow: 'hidden' }}>
      {/* Workspace Subheader */}
      <div style={{
        height: '52px',
        borderBottom: '1px solid var(--border-subtle)',
        background: 'var(--bg-secondary)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={onBack}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '6px',
              fontSize: '0.85rem',
              fontWeight: 600
            }}
          >
            <ArrowLeft size={16} />
            Problem List
          </button>
          <div style={{ height: '18px', width: '1px', background: 'var(--border-medium)' }} />
          <h1 style={{ fontSize: '1rem', fontWeight: 700, color: '#ffffff' }}>
            {problem.id}. {problem.title}
          </h1>
          <span className={`badge badge-${problem.difficulty.toLowerCase()}`}>
            {problem.difficulty}
          </span>
          <span className="badge badge-topic">
            {problem.topicName}
          </span>
        </div>

        {/* Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Language Selector */}
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{
              padding: '6px 12px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: '#ffffff',
              fontSize: '0.82rem',
              fontWeight: 600,
              outline: 'none',
              cursor: 'pointer'
            }}
          >
            <option value="python">Python 3.8</option>
            <option value="java">Java 17 (OpenJDK)</option>
            <option value="c">C (GCC 9.2)</option>
          </select>

          <button
            onClick={handleResetCode}
            title="Reset Starter Code"
            style={{
              padding: '6px 10px',
              borderRadius: 'var(--radius-md)',
              background: 'var(--bg-surface)',
              border: '1px solid var(--border-medium)',
              color: 'var(--text-secondary)',
              cursor: 'pointer'
            }}
          >
            <RotateCcw size={15} />
          </button>

          <button
            onClick={handleAskMentor}
            className="btn"
            style={{
              background: 'rgba(99, 102, 241, 0.15)',
              color: '#818cf8',
              border: '1px solid rgba(99, 102, 241, 0.35)',
              padding: '6px 14px',
              fontSize: '0.82rem'
            }}
          >
            <Sparkles size={15} color="#818cf8" />
            AI Mentor Review
          </button>

          <button
            onClick={handleRunTests}
            disabled={isExecuting}
            className="btn btn-secondary"
            style={{ padding: '6px 14px', fontSize: '0.82rem' }}
          >
            <Play size={14} />
            {isExecuting ? 'Running...' : 'Run Tests'}
          </button>

          <button
            onClick={handleSubmit}
            disabled={isExecuting}
            className="btn btn-success"
            style={{ padding: '6px 18px', fontSize: '0.82rem' }}
          >
            <Send size={14} />
            Submit Solution
          </button>
        </div>
      </div>

      {/* Main Split Layout */}
      <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
        {/* Left Pane: Problem Details & Test cases */}
        <div style={{
          width: '46%',
          borderRight: '1px solid var(--border-subtle)',
          display: 'flex',
          flexDirection: 'column',
          background: 'var(--bg-secondary)',
          overflow: 'hidden'
        }}>
          {/* Tabs header */}
          <div style={{
            display: 'flex',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'var(--bg-primary)',
            padding: '0 16px'
          }}>
            {['description', 'editorial', 'submissions'].map(tab => (
              <button
                key={tab}
                onClick={() => setActiveLeftTab(tab)}
                style={{
                  padding: '12px 16px',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: activeLeftTab === tab ? '2px solid var(--accent-primary)' : '2px solid transparent',
                  color: activeLeftTab === tab ? '#ffffff' : 'var(--text-muted)',
                  fontSize: '0.82rem',
                  fontWeight: 600,
                  textTransform: 'capitalize',
                  cursor: 'pointer'
                }}
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px 28px' }}>
            {activeLeftTab === 'description' && (
              <div>
                <h2 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: '14px', color: '#ffffff' }}>
                  {problem.title}
                </h2>

                <div style={{
                  color: 'var(--text-secondary)',
                  fontSize: '0.92rem',
                  lineHeight: '1.7',
                  whiteSpace: 'pre-line',
                  marginBottom: '28px'
                }}>
                  {problem.description}
                </div>

                {/* Sample Test Cases */}
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>
                  Examples & Sample Test Cases
                </h3>
                {problem.sampleTestCases?.map((tc, idx) => (
                  <div
                    key={tc.id || idx}
                    style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-medium)',
                      borderRadius: 'var(--radius-md)',
                      padding: '16px',
                      marginBottom: '16px'
                    }}
                  >
                    <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', marginBottom: '8px' }}>
                      Example {idx + 1}
                    </div>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Input:</span>
                      <pre style={{
                        background: 'var(--bg-tertiary)',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        marginTop: '4px',
                        color: '#ffffff'
                      }}>{tc.inputData}</pre>
                    </div>
                    <div style={{ marginBottom: '8px' }}>
                      <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', display: 'block' }}>Expected Output:</span>
                      <pre style={{
                        background: 'var(--bg-tertiary)',
                        padding: '8px 12px',
                        borderRadius: '6px',
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.82rem',
                        marginTop: '4px',
                        color: '#34d399'
                      }}>{tc.expectedOutput}</pre>
                    </div>
                    {tc.explanation && (
                      <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', fontStyle: 'italic', marginTop: '6px' }}>
                        Explanation: {tc.explanation}
                      </p>
                    )}
                  </div>
                ))}

                {/* Constraints */}
                {problem.constraintsText && (
                  <div style={{ marginTop: '24px' }}>
                    <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: '#ffffff', marginBottom: '10px' }}>
                      Constraints
                    </h3>
                    <pre style={{
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border-subtle)',
                      padding: '14px',
                      borderRadius: 'var(--radius-md)',
                      fontSize: '0.82rem',
                      color: 'var(--text-secondary)',
                      fontFamily: 'var(--font-mono)',
                      whiteSpace: 'pre-line'
                    }}>
                      {problem.constraintsText}
                    </pre>
                  </div>
                )}
              </div>
            )}

            {activeLeftTab === 'editorial' && (
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>
                  Algorithmic Approach & Analysis
                </h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: '1.7' }}>
                  <p style={{ marginBottom: '12px' }}>
                    <strong>1. Brute Force (O(N²)):</strong> Checking every pair requires two nested loops. While intuitive, it triggers Time Limit Exceeded (TLE) on large arrays.
                  </p>
                  <p style={{ marginBottom: '12px' }}>
                    <strong>2. Optimal Hash Map / Two Pointers (O(N)):</strong> Store elements in a hash table or use two converging pointers. For each element <code className="code-font" style={{ color: '#818cf8' }}>x</code>, compute its complement <code className="code-font" style={{ color: '#818cf8' }}>target - x</code>. This achieves linear runtime.
                  </p>
                  <div style={{
                    background: 'rgba(99, 102, 241, 0.1)',
                    border: '1px solid rgba(99, 102, 241, 0.3)',
                    padding: '14px',
                    borderRadius: 'var(--radius-md)',
                    marginTop: '16px'
                  }}>
                    <strong style={{ color: '#818cf8' }}>Complexity Summary:</strong>
                    <ul style={{ paddingLeft: '20px', marginTop: '6px', fontSize: '0.85rem' }}>
                      <li>Time Complexity: <strong>O(N)</strong></li>
                      <li>Auxiliary Space Complexity: <strong>O(N)</strong></li>
                    </ul>
                  </div>
                </div>
              </div>
            )}

            {activeLeftTab === 'submissions' && (
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: '#ffffff', marginBottom: '12px' }}>
                  Recent Submissions
                </h3>
                <div style={{
                  background: 'var(--bg-primary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: 'var(--radius-md)',
                  padding: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  <div>
                    <span style={{ color: '#10b981', fontWeight: 700, fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <CheckCircle2 size={16} /> Accepted
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Language: Python 3 • Runtime: 24 ms
                    </span>
                  </div>
                  <button
                    onClick={() => {
                      const review = {
                        submissionId: 101,
                        timeComplexity: "O(N)",
                        spaceComplexity: "O(1)",
                        summary: "Accepted submission with optimal linear time execution.",
                        strengths: ["Clean pointer convergence", "No heap allocations"],
                        edgeCases: ["Single element array", "Boundary duplicate heights"],
                        hints: ["Keep up the good work!"]
                      };
                      setReviewData(review);
                      setShowReviewModal(true);
                    }}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.78rem', padding: '6px 12px' }}
                  >
                    View AI Review
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Right Pane: Code Editor + Test Runner Terminal */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: 'var(--bg-primary)' }}>
          {/* Editor Header */}
          <div style={{
            height: '40px',
            borderBottom: '1px solid var(--border-subtle)',
            background: 'var(--bg-secondary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 16px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '0.8rem' }}>
              <FileCode size={15} />
              <span>solution.{language === 'python' ? 'py' : language === 'java' ? 'java' : 'c'}</span>
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Auto-saved • UTF-8
            </span>
          </div>

          {/* Monaco-Style Code Editor Area */}
          <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck="false"
              className="code-font"
              style={{
                width: '100%',
                height: '100%',
                background: '#090d16',
                color: '#e2e8f0',
                fontSize: '0.92rem',
                lineHeight: '1.6',
                border: 'none',
                outline: 'none',
                resize: 'none',
                padding: '20px 24px',
                fontFamily: 'var(--font-mono)',
                tabSize: 4
              }}
            />
          </div>

          {/* Bottom Execution & Test Cases Drawer */}
          <div style={{
            height: '240px',
            borderTop: '1px solid var(--border-subtle)',
            background: 'var(--bg-secondary)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Drawer Header */}
            <div style={{
              height: '38px',
              borderBottom: '1px solid var(--border-subtle)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '0 16px',
              background: 'var(--bg-tertiary)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', fontWeight: 600 }}>
                <Terminal size={14} color="var(--accent-primary)" />
                <span>Testcase Results</span>
              </div>

              {testResult && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '14px', fontSize: '0.75rem' }}>
                  <span style={{
                    color: testResult.status === 'ACCEPTED' ? '#34d399' : '#fb7185',
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px'
                  }}>
                    {testResult.status === 'ACCEPTED' ? <CheckCircle2 size={14} /> : <XCircle size={14} />}
                    {testResult.status}
                  </span>
                  <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Clock size={13} /> {testResult.executionTimeMs} ms
                  </span>
                  <span style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Cpu size={13} /> {testResult.memoryUsedKb} KB
                  </span>
                </div>
              )}
            </div>

            {/* Test Case Content */}
            <div style={{ flex: 1, padding: '14px 18px', overflowY: 'auto' }}>
              {testResult ? (
                <div>
                  <div style={{ display: 'flex', gap: '8px', marginBottom: '12px' }}>
                    {problem.sampleTestCases?.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setSelectedTestCaseIdx(idx)}
                        style={{
                          padding: '4px 12px',
                          borderRadius: '6px',
                          fontSize: '0.78rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          background: selectedTestCaseIdx === idx ? 'var(--bg-surface)' : 'var(--bg-primary)',
                          color: selectedTestCaseIdx === idx ? '#ffffff' : 'var(--text-muted)',
                          border: selectedTestCaseIdx === idx ? '1px solid var(--accent-primary)' : '1px solid var(--border-subtle)'
                        }}
                      >
                        Case {idx + 1}
                      </button>
                    ))}
                  </div>

                  <div style={{
                    background: 'var(--bg-primary)',
                    padding: '12px',
                    borderRadius: '6px',
                    fontSize: '0.8rem',
                    fontFamily: 'var(--font-mono)'
                  }}>
                    <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Input:</div>
                    <div style={{ color: '#ffffff', marginBottom: '8px' }}>
                      {problem.sampleTestCases?.[selectedTestCaseIdx]?.inputData || "Standard input"}
                    </div>
                    <div style={{ color: 'var(--text-muted)', marginBottom: '4px' }}>Output:</div>
                    <div style={{ color: testResult.status === 'ACCEPTED' ? '#34d399' : '#fb7185' }}>
                      {testResult.compilerOutput || "Passed successfully"}
                    </div>
                  </div>
                </div>
              ) : (
                <div style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '100%',
                  color: 'var(--text-muted)',
                  fontSize: '0.85rem',
                  gap: '6px'
                }}>
                  <Play size={20} opacity={0.4} />
                  <span>Click "Run Tests" or "Submit Solution" to evaluate your code.</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* AI Code Review Modal */}
      {showReviewModal && reviewData && (
        <AICodeReviewModal
          review={reviewData}
          onClose={() => setShowReviewModal(false)}
        />
      )}
    </div>
  );
}
