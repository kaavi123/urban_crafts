import React from 'react';
import './Collections.css';

// 1. Pehle saari images ko top par import karo
import sideboardImg from './assets/sideboard.png';
import coffeeTableImg from './assets/coffee_table.png';
import chairImg from './assets/chair.png';
import wardrobeImg from './assets/wardrobe.png';

function Collections() {
  // 2. Ab string ke bajaye un imported variables ko use karo
  const collectionData = [
    { id: 1, title: 'SIDEBOARDS', image: sideboardImg },
    { id: 2, title: 'COFFEE TABLES', image: coffeeTableImg },
    { id: 3, title: 'CHAIRS', image: chairImg },
    { id: 4, title: 'WARDROBE', image: wardrobeImg },
  ];

  return (
    <div className="collections-section" id="collections">
      {/* ... baaki poera code bilkul same rahega ... */}
      <div className="features-container">
        <div className="feature-item">SUSTAINABLE MATERIALS</div>
        <div className="feature-divider"></div>
        <div className="feature-item">HANDCRAFTED WITH CARE</div>
        <div className="feature-divider"></div>
        <div className="feature-item">DURABLE & BUILD TO LAST</div>
        <div className="feature-divider"></div>
        <div className="feature-item">WORLDWIDE SHIPPING</div>
      </div>

      <div className="section-divider-line"></div>

      <div className="view-all-wrapper">
        <a href="#all" className="view-all-link">VIEW ALL COLLECTIONS &rarr;</a>
      </div>

      <div className="cards-grid">
        {collectionData.map((item) => (
          <div key={item.id} className="collection-card">
            <div className="card-image-box">
              <img src={item.image} alt={item.title} className="product-img" />
            </div>
            <div className="card-footer">
              <h3 className="card-title">{item.title}</h3>
              <span className="card-arrow">&rarr;</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bottom-banner">
        <div className="explore-more-line">
          <span className="banner-arrow">&rarr;</span>
          <span className="explore-text">explore much more with us</span>
        </div>
        <h2 className="footer-headline">
          CRAFTED FOR EVERY SPACE. PEACEFULLY. DYNAMICALLY. PATIENTLY.
        </h2>
      </div>
    </div>
  );
}

export default Collections;