import React from 'react';
import '../styles/creations.css';

const creationsData = [
  {
    id: 1,
    title: 'Oil Smudge Paintings',
    description: 'Transform photos into digital oil masterpieces.',
    image: 'oil_painting.jpg' // Use placeholder or existing asset
  },
  {
    id: 2,
    title: 'Mosaic Frames',
    description: 'Thousands of memories in one big picture.',
    image: 'hero_frames.png'
  },
  {
    id: 3,
    title: '3D Illusion Lamps',
    description: 'Light up your moments with custom acrylic art.',
    image: 'hero_gift_yellow.jpg'
  }
];

const Creations = () => {
  return (
    <section className="creations">
      <div className="container">
        <div className="creations__header">
          <h2 className="creations__title">Our Creations</h2>
          <p className="creations__subtitle">Handcrafted with precision and love</p>
        </div>
        
        <div className="creations__grid">
          {creationsData.map((item) => (
            <div key={item.id} className="creation-card">
              <div className="creation-card__image-wrapper">
                 {/* Placeholder src logic - in real app would be dynamic */}
                 <div className="creation-card__placeholder"></div>
              </div>
              <div className="creation-card__content">
                <h3 className="creation-card__title">{item.title}</h3>
                <p className="creation-card__desc">{item.description}</p>
                <span className="creation-card__link">View Collection &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Creations;
