import React, { useState, useEffect } from 'react';
import { endOfYearExpectations } from '../data/curriculum';

export default function ProgressTracker() {
  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('studentProgress');
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem('studentProgress', JSON.stringify(progress));
  }, [progress]);

  const toggleProgress = (index) => {
    setProgress((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const completedCount = Object.values(progress).filter(Boolean).length;
  const totalCount = endOfYearExpectations.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="progress-tracker">
      <h2 style={{ marginBottom: '20px', fontSize: '2rem', color: '#333' }}>
        End of Year Progress Tracker
      </h2>

      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${percentage}%` }}>
          {percentage}% Complete
        </div>
      </div>

      <p style={{ textAlign: 'center', fontSize: '1.2rem', marginBottom: '20px' }}>
        {completedCount} of {totalCount} goals achieved
      </p>

      <div>
        {endOfYearExpectations.map((expectation, index) => (
          <div key={index} className="progress-item">
            <input
              type="checkbox"
              className="progress-checkbox"
              checked={progress[index] || false}
              onChange={() => toggleProgress(index)}
              id={`expectation-${index}`}
            />
            <label
              htmlFor={`expectation-${index}`}
              style={{
                cursor: 'pointer',
                fontSize: '1.1rem',
                textDecoration: progress[index] ? 'line-through' : 'none',
                opacity: progress[index] ? 0.6 : 1,
              }}
            >
              {expectation}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
