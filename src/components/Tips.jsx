import React from 'react';
import { homeschoolTips } from '../data/curriculum';

export default function Tips() {
  return (
    <div>
      <h2 style={{ marginBottom: '20px', fontSize: '2rem', color: '#333' }}>
        Homeschooling Tips & Best Practices
      </h2>

      <div className="tips-grid">
        {homeschoolTips.map((tip, index) => (
          <div key={index} className="tip-card">
            <p style={{ fontSize: '1.1rem', lineHeight: '1.6' }}>{tip}</p>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '40px' }} className="area-section">
        <h3 style={{ color: '#667eea', marginBottom: '20px' }}>
          Assessment Approach
        </h3>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '15px' }}>
          First graders in the Italian system are assessed through:
        </p>
        <ul className="activities-list">
          <li>Observation during activities</li>
          <li>Oral questioning</li>
          <li>Simple written exercises</li>
          <li>Practical demonstrations</li>
          <li>No numerical grades - descriptive evaluations instead</li>
        </ul>
      </div>

      <div style={{ marginTop: '30px' }} className="area-section">
        <h3 style={{ color: '#667eea', marginBottom: '20px' }}>
          Learning Materials
        </h3>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '15px' }}>
          Typical materials used in Italian first grade:
        </p>
        <ul className="topics-list">
          <li>Textbooks (provided free by municipality in Italy)</li>
          <li>Workbooks for practice</li>
          <li>Manipulatives (blocks, counters, abacus)</li>
          <li>Flashcards</li>
          <li>Picture books</li>
          <li>Art supplies</li>
          <li>Musical instruments</li>
        </ul>
      </div>

      <div style={{ marginTop: '30px', padding: '25px', background: '#fff3cd', borderRadius: '15px', borderLeft: '5px solid #ffc107' }}>
        <h3 style={{ color: '#856404', marginBottom: '15px' }}>
          Important Reminder
        </h3>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#856404' }}>
          <strong>Every child learns at their own pace.</strong> This curriculum is a guide, not a rigid requirement. Focus on building confidence and a love of learning! The Italian education system emphasizes holistic development, not just academic achievement.
        </p>
      </div>

      <div style={{ marginTop: '30px' }} className="area-section">
        <h3 style={{ color: '#667eea', marginBottom: '20px' }}>
          Official Resources
        </h3>
        <p style={{ fontSize: '1.1rem', lineHeight: '1.8', marginBottom: '15px' }}>
          This platform is based on the official Italian Ministry of Education curriculum guidelines for primary schools.
        </p>
        <a
          href="https://www.mim.gov.it/documents/20182/51310/DM+254_2012.pdf"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: 'inline-block',
            padding: '12px 24px',
            background: '#667eea',
            color: 'white',
            textDecoration: 'none',
            borderRadius: '25px',
            fontSize: '1rem',
            fontWeight: '600',
            transition: 'all 0.3s ease',
          }}
          onMouseOver={(e) => e.target.style.background = '#764ba2'}
          onMouseOut={(e) => e.target.style.background = '#667eea'}
        >
          📄 View Official Curriculum Document (PDF)
        </a>
      </div>
    </div>
  );
}
