import React from 'react';
import './ProjectsContact.css';
// Apni project center table image ko assets me save karke import karein
import projectImg from './assets/project_table.png'; 

function ProjectsContact() {
  return (
    <div className="projects-contact-section" id="projects">
      
      {/* ================= PROJECTS UPPER SECTION ================= */}
      <div className="projects-container">
        <div className="project-image-side">
          <img src={projectImg} alt="Featured Project Table" className="featured-project-img" />
        </div>
        
        <div className="project-text-side">
          <div className="project-info-block">
            <h4 className="project-label">PROJECTS</h4>
            <h2 className="project-headline-cursive">
              Designed for <br /> Inspiring Spaces
            </h2>
            <a href="#all-projects" className="view-projects-btn">VIEW PROJECTS &rarr;</a>
          </div>

          <div className="project-vertical-divider"></div>

          <div className="project-quote-block">
            <p className="project-quote-text">
              They deliver more than furniture - they deliver reliability and timeless design.
            </p>
            <span className="project-author">- INTERIOR STUDIO, MUMBAI</span>
          </div>
        </div>
      </div>

      {/* ================= FOOTER / CONTACT LOWER SECTION ================= */}
      <footer className="footer-container" id="contact">
        <div className="footer-cols">
          
          {/* Contact Form Column */}
          <div className="footer-col-form">
            <h4 className="footer-heading">GET IN TOUCH</h4>
            <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>NAME :</label>
                <input type="text" className="form-input" />
              </div>
              <div className="form-group">
                <label>CONTACT :</label>
                <input type="text" className="form-input" />
              </div>
              <div className="form-group">
                <label>EMAIL :</label>
                <input type="email" className="form-input" />
              </div>
            </form>
          </div>

          {/* Collections Navigation Links Column */}
          <div className="footer-col-links">
            <h4 className="footer-heading">COLLECTIONS</h4>
            <ul className="footer-links-list">
              <li><a href="#sideboards">SIDEBOARDS</a></li>
              <li><a href="#bed-frames">BED FRAMES</a></li>
              <li><a href="#dining-tables">DINING TABLES</a></li>
              <li><a href="#coffee-tables">COFFEE TABLES</a></li>
              <li><a href="#chairs">CHAIRS</a></li>
              <li><a href="#tv-units">TV UNITS</a></li>
              <li><a href="#wardrobes">WARDROBES</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Logo & Separation Line */}
        <div className="footer-bottom-divider"></div>
        <div className="footer-logo">URBAN CRAFTS</div>
      </footer>

    </div>
  );
}

export default ProjectsContact;