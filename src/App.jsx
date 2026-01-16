import React, { useState } from 'react';
import Dashboard from './components/Dashboard';
import SubjectDetail from './components/SubjectDetail';
import ProgressTracker from './components/ProgressTracker';
import Tips from './components/Tips';
import './styles/App.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('subjects');
  const [selectedSubject, setSelectedSubject] = useState(null);

  const handleSelectSubject = (subjectId) => {
    setSelectedSubject(subjectId);
  };

  const handleBackToSubjects = () => {
    setSelectedSubject(null);
  };

  return (
    <div className="app">
      <header className="header">
        <h1>🇮🇹 Italian Homeschool Curriculum</h1>
        <p>First Grade (Classe Prima) - Complete Learning Platform</p>
      </header>

      <div className="container">
        {!selectedSubject && (
          <nav className="nav-tabs">
            <button
              className={`nav-tab ${activeTab === 'subjects' ? 'active' : ''}`}
              onClick={() => setActiveTab('subjects')}
            >
              📚 Subjects
            </button>
            <button
              className={`nav-tab ${activeTab === 'progress' ? 'active' : ''}`}
              onClick={() => setActiveTab('progress')}
            >
              📊 Progress Tracker
            </button>
            <button
              className={`nav-tab ${activeTab === 'tips' ? 'active' : ''}`}
              onClick={() => setActiveTab('tips')}
            >
              💡 Tips & Resources
            </button>
          </nav>
        )}

        <div className="content-card">
          {selectedSubject ? (
            <SubjectDetail
              subjectId={selectedSubject}
              onBack={handleBackToSubjects}
            />
          ) : (
            <>
              {activeTab === 'subjects' && (
                <Dashboard onSelectSubject={handleSelectSubject} />
              )}
              {activeTab === 'progress' && <ProgressTracker />}
              {activeTab === 'tips' && <Tips />}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
