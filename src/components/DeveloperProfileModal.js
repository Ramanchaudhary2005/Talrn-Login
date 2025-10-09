import React from 'react';
import './DeveloperProfileModal.css';

const DeveloperProfileModal = ({ developer, onClose }) => {
  if (!developer) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{developer.name}</h2>
          <button className="close-button" onClick={onClose}>×</button>
        </div>

        <div className="modal-body">
          {/* Basic Info */}
          <div className="profile-section">
            <div className="profile-header">
              <div className="avatar-large">{developer.name.charAt(0)}</div>
              <div className="profile-basic-info">
                <h3>{developer.work_title}</h3>
                <p className="availability">{developer.availability}</p>
                <p className="experience">{developer.total_experience} of experience</p>
              </div>
            </div>
            <p className="summary">{developer.summary}</p>
          </div>

          {/* Technical Skills */}
          <div className="profile-section">
            <h4>Technical Skills</h4>
            <div className="skills-grid">
              {developer.technical_skills.map((skill, index) => (
                <div key={index} className="skill-item">
                  <span className="skill-name">{skill.skill}</span>
                  <span className="skill-experience">{skill.experience}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Other Skills */}
          <div className="profile-section">
            <h4>Additional Skills</h4>
            <div className="other-skills">
              {developer.other_skills.map((skill, index) => (
                <span key={index} className="other-skill-chip">{skill}</span>
              ))}
            </div>
          </div>

          {/* Work History */}
          <div className="profile-section">
            <h4>Work Experience</h4>
            <div className="work-history">
              {developer.work_history.map((job, index) => (
                <div key={index} className="work-item">
                  <div className="work-header">
                    <h5>{job.title}</h5>
                    <span className="work-dates">{job.dates}</span>
                  </div>
                  <p className="work-company">{job.company}</p>
                  <p className="work-description">{job.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Projects */}
          <div className="profile-section">
            <h4>Key Projects</h4>
            <div className="projects-list">
              {developer.projects.map((project, index) => (
                <div key={index} className="project-item">
                  <div className="project-header">
                    <h5>{project.title}</h5>
                    <span className="project-industry">{project.industry}</span>
                  </div>
                  <p className="project-description">{project.description}</p>
                  <div className="project-responsibilities">
                    <strong>Roles & Responsibilities:</strong>
                    <p>{project.roles_and_responsibilities}</p>
                  </div>
                  <div className="project-technologies">
                    <strong>Technologies Used:</strong>
                    <div className="tech-chips">
                      {project.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-chip">{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="profile-section">
            <h4>Education</h4>
            <div className="education-list">
              {developer.education.map((edu, index) => (
                <div key={index} className="education-item">
                  <h5>{edu.degree}</h5>
                  <p className="education-university">{edu.university}</p>
                  <p className="education-years">{edu.years}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div className="profile-section">
            <h4>Languages</h4>
            <div className="languages-list">
              {developer.languages.map((lang, index) => (
                <div key={index} className="language-item">
                  <span className="language-name">{lang.language}</span>
                  <span className="language-proficiency">{lang.proficiency}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="hire-button">Hire {developer.name.split(' ')[0]}</button>
          <button className="download-button">Download CV</button>
        </div>
      </div>
    </div>
  );
};

export default DeveloperProfileModal;
