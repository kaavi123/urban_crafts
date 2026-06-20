import React from 'react';
import './About.css';
// Image ko variable me import kiya takki Vite iska path sahi se resolve kare
import aboutBg from './assets/about_bg.png'; 

function About() {
  return (
    <div 
      className="about-section" 
      id="about" 
      style={{ backgroundImage: `url(${aboutBg})` }} // Inline style background fix
    >
      {/* Dark tint overlay */}
      <div className="about-overlay"></div>

      <div className="about-container">
        {/* Top Header Section */}
        <div className="about-header">
          <h2 className="about-title">ABOUT</h2>
          <div className="about-header-line"></div>
        </div>

        {/* Paragraphs */}
        <div className="about-content">
          <p className="about-text-cursive">
            We are Team Urban Crafts, a handicraft manufacturing unit established in the 
            Blue City of Jodhpur, Rajasthan, India. We specialise in high-quality wooden 
            furniture, supported by an extensive team with expertise in crafting durable and 
            aesthetically appealing pieces that align with modern and classic design trends.
          </p>

          <p className="about-text-cursive">
            With a deep appreciation for design and durability, we founded this company to 
            redefine the way furniture is made and experienced. Our journey began with a 
            simple belief: <span className="about-highlight">THAT FURNITURE SHOULD BE MORE THAN FUNCTIONAL—IT 
            SHOULD REFLECT ARTISTRY, HERITAGE, AND PURPOSE.</span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;