import React from 'react';
import './FindDevPage.css';

const mockDevelopers = [
  {
    id: 'AXQ2263',
    name: 'Fifadra J',
    title: 'Team Lead, 7 years',
    skills: ['Python', 'AWS', 'PostgreSQL'],
    industries: ['Automobile', 'Communications and Media'],
  },
  {
    id: 'AXQ2735',
    name: 'Borhade S',
    title: 'PHP Laravel Developer, 7 years',
    skills: ['PHP', 'Laravel', 'Vue.js'],
    industries: ['IT services'],
  },
  {
    id: 'AXF171',
    name: 'Kumar S',
    title: 'Front End Developer, 12 years',
    skills: ['PHP', 'JavaScript', 'xamp'],
    industries: ['Ecommerce', 'Fintech'],
  },
  {
    id: 'AXO23617',
    name: 'Daudia K',
    title: 'Senior React Native, 11 years',
    skills: ['SwiftUI', 'Xcode', 'Git'],
    industries: ['Ecommerce', 'Finance', 'Food Delivery', 'Healthcare'],
  },
];

function FindDevPage() {
  return (
    <div className="finddev-page">
      <aside className="finddev-sidebar">
        <div className="sidebar-section">
          <h3>Hiring resources</h3>
          <ul>
            <li>Guide to Hiring devs</li>
            <li>Job Template</li>
            <li>Interview Questions</li>
            <li>Common Mistakes</li>
          </ul>
        </div>

        <div className="sidebar-section">
          <h3>Need help?</h3>
          <ul>
            <li>Book a meeting</li>
            <li>Chat with an expert</li>
          </ul>
        </div>
      </aside>

      <section className="finddev-content">
        <div className="search-bar">
          <input type="text" placeholder="Search for skills" />
        </div>

        <div className="profiles-grid">
          {mockDevelopers.map((dev) => (
            <article key={dev.id} className="profile-card">
              <div className="profile-header">
                <div className="avatar-circle">A</div>
                <div className="profile-meta">
                  <div className="profile-name">{dev.name}</div>
                  <div className="profile-title">{dev.title}</div>
                </div>
              </div>

              <div className="chip-row">
                {dev.skills.map((s) => (
                  <span key={s} className="chip">{s}</span>
                ))}
              </div>

              <p className="profile-desc">Seasoned developer with strong track record delivering high-quality, scalable solutions.</p>

              <div className="industries">
                <span className="industries-label">Industries:</span>
                <span className="industries-list">{dev.industries.join(', ')}</span>
              </div>

              <div className="card-actions">
                <button className="link-button">Hire {dev.name.split(' ')[0]}</button>
                <button className="link-button">Download PDF</button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

export default FindDevPage;


