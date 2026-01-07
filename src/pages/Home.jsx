import React from 'react';
import { Link } from 'react-router-dom';
import Hero from '../components/Hero';
import ProductCard from '../components/ProductCard';
import { products } from '../data/products';
import { ArrowRight, Star } from 'lucide-react';
import ContactSection from '../components/ContactSection'; // Assuming we'll refactor this next
// We can remove other old components if not needed

const Home = () => {
  // Get top 12 featured products
  const featuredProducts = products.slice(0, 12);

  return (
    <>
      <Hero />
      
      {/* Featured Products Section */}
      <section className="py-20 bg-bg-primary">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <span className="text-brand-accent font-bold tracking-wider uppercase mb-2 block">Bestsellers</span>
              <h2 className="text-4xl font-display font-bold text-brand-primary">Featured Creations</h2>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-2 text-brand-primary hover:text-brand-accent transition-colors">
              View All <ArrowRight size={20} />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6 lg:gap-8 mb-12">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="text-center md:hidden">
            <Link to="/shop" className="btn btn-secondary w-full">
              View All Products
            </Link>
          </div>
        </div>
      </section>




      {/* Contact Section Preview */}
      <ContactSection />
    </>
  );
};

export default Home;
