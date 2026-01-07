import React from 'react';
import '../styles/why-choose.css';

const features = [
  {
    id: 1,
    title: 'Emotion',
    description: 'We don’t just print photos; we capture feelings. Every piece is crafted to tell your unique story.'
  },
  {
    id: 2,
    title: 'Quality',
    description: 'Museum-grade materials and premium finishes ensure your memories last a lifetime.'
  },
  {
    id: 3,
    title: 'Customization',
    description: 'Tailor-made to your vision. From size to style, every detail is yours to decide.'
  }
];

const WhyChoose = () => {
  return (
    <section className="why-choose">
      <div className="container">
        <div className="why-choose__header">
          <h2 className="why-choose__title">Why Choose Swekka?</h2>
        </div>
        
        <div className="why-choose__grid">
          {features.map((feature) => (
            <div key={feature.id} className="feature-card">
              <div className="feature-card__number">0{feature.id}</div>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChoose;
