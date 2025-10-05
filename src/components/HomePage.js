import React from 'react';
import './HomePage.css';

const HomePage = () => {
  const developers = [
    {
      name: "Thummar B",
      role: "iOS Development",
      company: "Worked at Capgemini"
    },
    {
      name: "Garg R",
      role: "Senior iOS Developer",
      company: "Worked on PayTM"
    },
    {
      name: "Pradhan R",
      role: "Lead iOS Developer",
      company: "Worked on Standard Chartered"
    },
    {
      name: "Diouf O",
      role: "Senior iOS Developer",
      company: "Worked at Microsoft"
    }
  ];

  const clients = [
    { name: "Remoteshare", duration: "12 month engagement", active: false },
    { name: "1871", duration: "12 month engagement", active: false },
    { name: "UCFS", duration: "12 month engagement", active: true },
    { name: "Keller Offers", duration: "12 month engagement", active: false },
    { name: "Simple night", duration: "12 month engagement", active: false },
    { name: "EVA", duration: "12 month engagement", active: false },
    { name: "Assuricare", duration: "12 month engagement", active: false },
    { name: "Arkstone", duration: "12 month engagement", active: false },
    { name: "Videobomb", duration: "12 month engagement", active: false },
    { name: "Farechild", duration: "12 month engagement", active: false },
    { name: "Aurum", duration: "12 month engagement", active: false }
  ];

  return (
    <div className="homepage">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Find & Hire iOS Developers with Ease
            </h1>
            <p className="hero-description">
              Bring the right talent to your team effortlessly with Talrn
            </p>
            <p className="hero-subdescription">
              Hire pre-vetted remote iOS developers with strong technical & communication skills within 48 hours.
            </p>
            <div className="hero-form">
              <input 
                type="email" 
                placeholder="Your work email" 
                className="email-input"
              />
              <button className="hire-btn">Hire iOS Dev</button>
            </div>
            <div className="job-seeker-link">
              <span>Looking for remote iOS dev jobs</span>
              <a href="#apply" className="apply-link">Apply here</a>
            </div>
          </div>
          
          <div className="developer-profiles">
            <div className="profiles-container">
              {developers.map((dev, index) => (
                <div key={index} className="profile-card">
                  <div className="profile-avatar">
                    <div className="avatar-placeholder">
                      {dev.name.split(' ').map(n => n[0]).join('')}
                    </div>
                  </div>
                  <div className="profile-info">
                    <h4 className="profile-name">{dev.name}</h4>
                    <p className="profile-role">{dev.role}</p>
                    <p className="profile-company">{dev.company}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          <p className="stats-text">
            Explore 411+ iOS developers from 71+ countries, delivering 2516+ projects.
          </p>
          <p className="stats-text">
            Discover 102+ industry expert in Ecommerce, Health and Fitness & more with, 326+ technology specialists in Swift, ObjectiveC & more
          </p>
        </div>
      </section>

      {/* Client Showcase Section */}
      <section className="client-showcase">
        <div className="showcase-container">
          <h2 className="showcase-title">
            We've helped <strong>250+ clients</strong> outsource their software development
          </h2>
          <p className="showcase-subtitle">And just to name a few...</p>
          
          <div className="clients-grid">
            {clients.map((client, index) => (
              <div key={index} className="client-card">
                {client.active && <div className="active-badge">Active</div>}
                <div className="client-info">
                  <h3 className="client-name">{client.name}</h3>
                  <p className="client-duration">{client.duration}</p>
                </div>
                <div className="client-logo">
                  <div className="logo-placeholder">
                    {client.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">
            Augment your team with highly-skilled iOS Developers
          </h2>
          <button className="cta-button">View Profiles</button>
        </div>
      </section>
    </div>
  );
};

export default HomePage;