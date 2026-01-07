import React from 'react';
import heroBg from '../assets/hero_bg.png';

const Hero = () => {
  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-no-repeat"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      {/* No overlays, no text, no blobs - just the original background image as requested */}

    </section>
  );
};

export default Hero;
