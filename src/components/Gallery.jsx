import React from 'react';
import '../styles/gallery.css';

// Placeholder or imported images would go here
const galleryItems = [
  { id: 1, size: 'large', image: 'Placeholder 1' },
  { id: 2, size: 'small', image: 'Placeholder 2' },
  { id: 3, size: 'small', image: 'Placeholder 3' },
  { id: 4, size: 'medium', image: 'Placeholder 4' },
  { id: 5, size: 'medium', image: 'Placeholder 5' },
  { id: 6, size: 'large', image: 'Placeholder 6' },
];

const Gallery = () => {
  return (
    <section className="gallery">
      <div className="container">
        <div className="gallery__header">
          <h2 className="gallery__title">Studio Gallery</h2>
          <p className="gallery__subtitle">A glimpse into our artistic journey</p>
        </div>
        
        <div className="gallery__grid">
          {galleryItems.map((item) => (
            <div key={item.id} className={`gallery-item gallery-item--${item.size}`}>
               <div className="gallery-item__content">
                  {/* Real img tag would go here */}
                  <div className="gallery-item__placeholder"></div>
                  <div className="gallery-item__overlay">
                    <span>View Art</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
