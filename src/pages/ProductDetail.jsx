import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, MessageCircle, ShieldCheck, Truck, Star } from 'lucide-react';
import { products } from '../data/products';

const ProductDetail = () => {
  const { id } = useParams();
  const product = products.find(p => p.id === parseInt(id) || p.id === id);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 text-center">
        <h2 className="text-3xl text-white font-bold mb-4">Product not found</h2>
        <Link to="/shop" className="btn btn-primary">Back to Shop</Link>
      </div>
    );
  }

  // Generate 3 images for slider (using the same main image for demo or placeholders)
  const productImages = [
    product.image,
    product.image, // Placeholder for 2nd image
    product.image  // Placeholder for 3rd image
  ];

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % productImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + productImages.length) % productImages.length);
  };

  const whatsappMessage = `Hi Swekka Studio, I'm interested in the ${product.name} (₹${product.price}). Could you please share more details?`;
  const whatsappLink = `https://wa.me/916374151807?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen pt-28 pb-20 container mx-auto px-4 md:px-8">
      {/* Breadcrumb */}
      <div className="text-gray-500 text-sm mb-8">
        <Link to="/" className="hover:text-brand-accent">Home</Link> / 
        <Link to="/shop" className="hover:text-brand-accent"> Shop</Link> / 
        <span className="text-brand-primary font-medium ml-1">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Image Slider */}
        <div className="relative">
          <div className="aspect-square bg-gray-50 rounded-3xl overflow-hidden relative border border-gray-100 group shadow-lg">
            <AnimatePresence mode='wait'>
              <motion.img 
                key={currentImageIndex}
                src={productImages[currentImageIndex]} 
                alt={`${product.name} View ${currentImageIndex + 1}`} 
                className="w-full h-full object-cover"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.3 }}
              />
            </AnimatePresence>

            {/* Navigation Arrows */}
            <button 
              onClick={prevImage}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-accent hover:text-white backdrop-blur-sm shadow-md"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 text-gray-800 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-brand-accent hover:text-white backdrop-blur-sm shadow-md"
            >
              <ChevronRight size={24} />
            </button>

            {/* Dots */}
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
              {productImages.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    currentImageIndex === idx ? 'bg-brand-accent w-6' : 'bg-white/50 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Thumbnails (Optional) */}
          <div className="flex gap-4 mt-4 justify-center">
            {productImages.map((img, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-colors shadow-sm ${
                  currentImageIndex === idx ? 'border-brand-accent' : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="flex flex-col justify-center">
          <span className="text-brand-accent font-bold tracking-wider uppercase mb-2">
            {product.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-brand-primary mb-6 leading-tight">
            {product.name}
          </h1>
          
          <div className="flex items-end gap-4 mb-8">
            <span className="text-3xl font-bold text-gray-900">₹{product.price.toLocaleString()}</span>
            <span className="text-lg text-gray-400 line-through mb-1">₹{(product.price * 1.2).toFixed(0)}</span>
            <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-md mb-2">
              Best Seller
            </span>
          </div>

          <div className="prose prose-lg text-gray-600 mb-8 leading-relaxed">
            <p>{product.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-10">
            <div className="flex items-center gap-3 text-gray-500">
              <ShieldCheck className="text-brand-accent" size={20} />
              <span className="text-sm">Premium Quality</span>
            </div>
            <div className="flex items-center gap-3 text-gray-500">
              <Truck className="text-brand-accent" size={20} />
              <span className="text-sm">Secure Delivery</span>
            </div>
            <div className="flex items-center gap-3 text-gray-500">
              <Star className="text-brand-accent" size={20} />
              <span className="text-sm">5-Star Rated Studio</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href={whatsappLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary flex-1 flex items-center justify-center gap-2 group shadow-xl shadow-brand-accent/20"
            >
              <MessageCircle className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Buy on WhatsApp
            </a>
            <Link to="/contact" className="btn btn-secondary flex-1 flex items-center justify-center">
              Custom Request
            </Link>
          </div>
          
          <p className="mt-4 text-xs text-gray-400 text-center sm:text-left">
            *Orders are processed manually via WhatsApp for a personalized experience.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
