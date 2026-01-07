import React, { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import Preloader from './Preloader';
import { AnimatePresence } from 'framer-motion';

const Layout = ({ children }) => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode='wait'>
        {loading && <Preloader onComplete={() => setLoading(false)} />}
      </AnimatePresence>
      
      {!loading && (
        <div className="flex flex-col min-h-screen bg-bg-primary text-text-primary overflow-x-hidden animate-in fade-in duration-700">
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
      )}
    </>
  );
};

export default Layout;
