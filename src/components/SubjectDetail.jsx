import React from 'react';
import { curriculumData } from '../data/curriculum';

export default function SubjectDetail({ subjectId, onBack }) {
  const subject = curriculumData[subjectId];

  if (!subject) return null;

  return (
    <div className="subject-detail">
      <button className="back-button" onClick={onBack}>
        ← Back to Subjects
      </button>

      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <div style={{ fontSize: '4rem' }}>{subject.icon}</div>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '10px', color: subject.color }}>
          {subject.name}
        </h2>
        <p style={{ fontSize: '1.5rem', color: '#666' }}>{subject.nameItalian}</p>
        <div className="hours" style={{ fontSize: '1rem', marginTop: '10px' }}>
          {subject.weeklyHours === 'integrated'
            ? 'Integrated across subjects'
            : `${subject.weeklyHours} hours per week`}
        </div>
      </div>

      {subject.areas ? (
        subject.areas.map((area, index) => (
          <div key={index} className="area-section">
            <h3>
              {area.name} ({area.nameItalian})
            </h3>

            {area.objectives && (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ color: '#555', marginBottom: '10px' }}>
                  Learning Objectives:
                </h4>
                <ul className="objectives-list">
                  {area.objectives.map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>
            )}

            {area.skills && (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ color: '#555', marginBottom: '10px' }}>Skills:</h4>
                <ul className="objectives-list">
                  {area.skills.map((skill, i) => (
                    <li key={i}>{skill}</li>
                  ))}
                </ul>
              </div>
            )}

            {area.progression && (
              <div className="progression">
                <h4 style={{ color: '#555', marginBottom: '15px' }}>
                  Learning Progression:
                </h4>
                {area.progression.map((prog, i) => (
                  <div key={i} className="progression-item">
                    <strong>
                      {prog.term || prog.step || `Step ${i + 1}`}:
                    </strong>{' '}
                    {prog.goal || prog.method}
                  </div>
                ))}
              </div>
            )}

            {area.activities && (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ color: '#555', marginBottom: '10px' }}>
                  Practical Activities:
                </h4>
                <ul className="activities-list">
                  {area.activities.map((activity, i) => (
                    <li key={i}>{activity}</li>
                  ))}
                </ul>
              </div>
            )}

            {area.spellingRules && (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ color: '#555', marginBottom: '10px' }}>
                  Key Spelling Rules:
                </h4>
                <ul className="activities-list">
                  {area.spellingRules.map((rule, i) => (
                    <li key={i}>{rule}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))
      ) : (
        <div className="area-section">
          {subject.objectives && (
            <div>
              <h4 style={{ color: '#555', marginBottom: '10px' }}>
                Learning Objectives:
              </h4>
              <ul className="objectives-list">
                {subject.objectives.map((obj, i) => (
                  <li key={i}>{obj}</li>
                ))}
              </ul>
            </div>
          )}

          {subject.topics && (
            <div style={{ marginTop: '20px' }}>
              <h4 style={{ color: '#555', marginBottom: '10px' }}>
                Topics Covered:
              </h4>
              <ul className="topics-list">
                {subject.topics.map((topic, i) => (
                  <li key={i}>{topic}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
