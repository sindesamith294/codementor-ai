import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ProblemList from './components/ProblemList';
import CodeWorkspace from './components/CodeWorkspace';
import RecommenderView from './components/RecommenderView';
import Dashboard from './components/Dashboard';
import { api } from './services/api';
import { MOCK_PROBLEMS, MOCK_TOPICS, MOCK_USER, MOCK_RECOMMENDATIONS, MOCK_TOPIC_PERFORMANCES } from './data/mockData';

export default function App() {
  const [activeTab, setActiveTab] = useState('problems'); // 'problems' | 'workspace' | 'recommender' | 'dashboard'
  const [selectedProblem, setSelectedProblem] = useState(MOCK_PROBLEMS[0]);
  const [problems, setProblems] = useState(MOCK_PROBLEMS);
  const [topics, setTopics] = useState(MOCK_TOPICS);
  const [user, setUser] = useState(MOCK_USER);
  const [recommendations, setRecommendations] = useState(MOCK_RECOMMENDATIONS);
  const [topicPerformances, setTopicPerformances] = useState(MOCK_TOPIC_PERFORMANCES);

  useEffect(() => {
    async function loadData() {
      const [probData, topicData, recData, dashData, perfData] = await Promise.all([
        api.getProblems(),
        api.getTopics(),
        api.getRecommendations(),
        api.getDashboardStats(),
        api.getTopicPerformance()
      ]);
      if (probData && probData.length) setProblems(probData);
      if (topicData && topicData.length) setTopics(topicData);
      if (recData && recData.length) setRecommendations(recData);
      if (perfData && perfData.length) setTopicPerformances(perfData);
    }
    loadData();
  }, []);

  const handleSelectProblem = async (problem) => {
    const fullProblem = await api.getProblemBySlug(problem.slug);
    setSelectedProblem(fullProblem || problem);
    setActiveTab('workspace');
  };

  const handleCompleteProblem = (problemId) => {
    setProblems(prev => prev.map(p => p.id === problemId ? { ...p, status: 'solved' } : p));
    setUser(prev => ({ ...prev, totalSolved: (prev.totalSolved || 0) + 1 }));
  };

  const handleRefreshRecommendations = async () => {
    const newRecs = await api.getRecommendations();
    setRecommendations(newRecs);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        user={user}
      />

      <main style={{ flex: 1 }}>
        {activeTab === 'problems' && (
          <ProblemList
            problems={problems}
            topics={topics}
            onSelectProblem={handleSelectProblem}
            onNavigateRecommender={() => setActiveTab('recommender')}
          />
        )}

        {activeTab === 'workspace' && selectedProblem && (
          <CodeWorkspace
            problem={selectedProblem}
            onBack={() => setActiveTab('problems')}
            onCompleteProblem={handleCompleteProblem}
          />
        )}

        {activeTab === 'recommender' && (
          <RecommenderView
            recommendations={recommendations}
            weakTopics={topicPerformances.filter(t => t.masteryScore < 0.6)}
            onSelectProblem={handleSelectProblem}
            onRefresh={handleRefreshRecommendations}
          />
        )}

        {activeTab === 'dashboard' && (
          <Dashboard
            stats={user}
            topicPerformances={topicPerformances}
            onSelectTopic={(slug) => {
              setActiveTab('problems');
            }}
            onNavigatePractice={() => setActiveTab('problems')}
          />
        )}
      </main>
    </div>
  );
}
