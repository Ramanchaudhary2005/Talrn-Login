import React, { useState } from 'react';
import './FindDevPage.css';
import DeveloperProfileModal from './DeveloperProfileModal';
import profilesData from '../profiles.json';

// Generate unique IDs for each developer
const developers = profilesData.map((profile, index) => ({
  id: `AX${String.fromCharCode(65 + Math.floor(index / 26))}${String(index + 1000).padStart(4, '0')}`,
  name: profile.name,
  title: `${profile.work_title}, ${profile.total_experience}`,
  skills: profile.technical_skills.map(skill => skill.skill),
  summary: profile.summary,
  availability: profile.availability,
  ...profile // Include all other properties from the JSON
}));

const PROFILES_PER_PAGE = 6;

function FindDevPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  
  // Filter developers based on search term
  const filteredDevelopers = developers.filter(developer => {
    if (!searchTerm.trim()) return true;
    
    const searchLower = searchTerm.toLowerCase();
    
    // Search in technical skills
    const hasMatchingSkill = developer.technical_skills.some(skill => 
      skill.skill.toLowerCase().includes(searchLower)
    );
    
    // Search in other skills
    const hasMatchingOtherSkill = developer.other_skills.some(skill => 
      skill.toLowerCase().includes(searchLower)
    );
    
    // Search in work title
    const hasMatchingTitle = developer.work_title.toLowerCase().includes(searchLower);
    
    // Search in name
    const hasMatchingName = developer.name.toLowerCase().includes(searchLower);
    
    return hasMatchingSkill || hasMatchingOtherSkill || hasMatchingTitle || hasMatchingName;
  });
  
  // Calculate pagination for filtered results
  const totalPages = Math.ceil(filteredDevelopers.length / PROFILES_PER_PAGE);
  const startIndex = (currentPage - 1) * PROFILES_PER_PAGE;
  const endIndex = startIndex + PROFILES_PER_PAGE;
  const currentDevelopers = filteredDevelopers.slice(startIndex, endIndex);

  const handlePrevious = () => {
    setCurrentPage(prev => Math.max(prev - 1, 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(prev + 1, totalPages));
  };

  const handlePageClick = (pageNumber) => {
    setCurrentPage(pageNumber);
  };

  const handleProfileClick = (developer) => {
    setSelectedDeveloper(developer);
  };

  const handleCloseModal = () => {
    setSelectedDeveloper(null);
  };

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page when searching
  };

  const clearSearch = () => {
    setSearchTerm('');
    setCurrentPage(1);
  };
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
          <input 
            type="text" 
            placeholder="Search for skills, languages, or developers..." 
            value={searchTerm}
            onChange={handleSearchChange}
          />
          {searchTerm && (
            <button className="clear-search" onClick={clearSearch}>×</button>
          )}
        </div>

        {/* Search Results Info */}
        {searchTerm && (
          <div className="search-results-info">
            <p>
              Found {filteredDevelopers.length} developer{filteredDevelopers.length !== 1 ? 's' : ''} 
              {searchTerm && ` matching "${searchTerm}"`}
            </p>
          </div>
        )}

        <div className="profiles-grid">
          {currentDevelopers.map((dev) => (
            <article key={dev.id} className="profile-card" onClick={() => handleProfileClick(dev)}>
              <div className="profile-header">
                <div className="avatar-circle">{dev.name.charAt(0)}</div>
                <div className="profile-meta">
                  <div className="profile-name">{dev.name}</div>
                  <div className="profile-title">{dev.title}</div>
                </div>
              </div>

              <div className="chip-row">
                {dev.skills.slice(0, 6).map((skill) => (
                  <span key={skill} className="chip">{skill}</span>
                ))}
                {dev.skills.length > 6 && (
                  <span className="chip">+{dev.skills.length - 6} more</span>
                )}
              </div>

              <p className="profile-desc">{dev.summary}</p>

              <div className="industries">
                <span className="industries-label">Availability:</span>
                <span className="industries-list">{dev.availability}</span>
              </div>

              <div className="card-actions">
                <button className="link-button" onClick={(e) => { e.stopPropagation(); }}>Hire {dev.name.split(' ')[0]}</button>
                <button className="link-button" onClick={(e) => { e.stopPropagation(); }}>Download PDF</button>
              </div>
            </article>
          ))}
        </div>

        {/* Pagination Controls - Only show if there are results */}
        {filteredDevelopers.length > 0 && (
          <div className="pagination">
            <button 
              className="pagination-btn" 
              onClick={handlePrevious}
              disabled={currentPage === 1}
            >
              Previous
            </button>
            
            <div className="pagination-numbers">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                <button
                  key={pageNumber}
                  className={`pagination-number ${currentPage === pageNumber ? 'active' : ''}`}
                  onClick={() => handlePageClick(pageNumber)}
                >
                  {pageNumber}
                </button>
              ))}
            </div>
            
            <button 
              className="pagination-btn" 
              onClick={handleNext}
              disabled={currentPage === totalPages}
            >
              Next
            </button>
          </div>
        )}

        {/* No Results Message */}
        {searchTerm && filteredDevelopers.length === 0 && (
          <div className="no-results">
            <p>No developers found matching "{searchTerm}"</p>
            <button className="clear-search-btn" onClick={clearSearch}>
              Clear search and show all developers
            </button>
          </div>
        )}
      </section>

      {/* Developer Profile Modal */}
      <DeveloperProfileModal 
        developer={selectedDeveloper} 
        onClose={handleCloseModal} 
      />
    </div>
  );
}

export default FindDevPage;


