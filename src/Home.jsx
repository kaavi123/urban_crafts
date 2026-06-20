import React from 'react';
import './Home.css';

function Home() {
  return (
    <div className="hero-container">
      {/* Background Overlay */}
      <div className="overlay"></div>

      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="logo">
          URBAN <br /> CRAFTS
        </div>
        <ul className="nav-links">
          <li><a href="#home" className="active">home</a></li>
          <li><a href="#collections">collections</a></li>
          <li><a href="#about">about</a></li>
          <li><a href="#projects">projects</a></li>
          <li><a href="#contact">contact</a></li>
        </ul>
      </nav>

      {/* Hero Content Section */}
      <div className="hero-content">
        <p className="subtitle">handcrafted furniture</p>
        
        <h1 className="main-heading-cursive">
          Timeless Designs. <br />
          Thoughtful Living.
        </h1>
        
        <p className="description">
          Rooted in tradition. Crafted for today. <br />
          Furniture that brings comfort to your soul.
        </p>
        
        <a href="#collections" className="explore-btn">
          EXPLORE COLLECTIONS
        </a>
      </div>
    </div>
  );
}

export default Home;