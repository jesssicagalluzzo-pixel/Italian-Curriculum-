import React from 'react';
import { curriculumData } from '../data/curriculum';

export default function Dashboard({ onSelectSubject }) {
  const subjects = Object.values(curriculumData);

  return (
    <div>
      <h2 style={{ marginBottom: '20px', fontSize: '2rem', color: '#333' }}>
        Subject Overview
      </h2>
      <div className="subjects-grid">
        {subjects.map((subject) => (
          <div
            key={subject.id}
            className="subject-card"
            style={{ borderLeftColor: subject.color }}
            onClick={() => onSelectSubject(subject.id)}
          >
            <div className="subject-icon">{subject.icon}</div>
            <h3>{subject.name}</h3>
            <div className="italian-name">{subject.nameItalian}</div>
            <div className="hours">
              {subject.weeklyHours === 'integrated'
                ? 'Integrated across subjects'
                : `${subject.weeklyHours} hours/week`}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
