import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <motion.div 
      className="group relative bg-white border border-gray-100 rounded-2xl md:rounded-3xl overflow-hidden hover:border-brand-accent/30 transition-all duration-300 hover:shadow-xl hover:shadow-gray-200/50"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gray-50">
        <Link to={`/product/${product.id}`} className="block w-full h-full">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
          />
        </Link>
        
        {/* Overlay Actions - Desktop mainly */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none md:pointer-events-auto flex items-center justify-center backdrop-blur-[2px]">
          <Link 
            to={`/product/${product.id}`} 
            className="hidden md:inline-flex btn btn-primary scale-90 group-hover:scale-100 transition-transform shadow-lg"
          >
            View Details
          </Link>
        </div>

        {/* Wishlist Button */}
        <button className="absolute top-2 right-2 md:top-3 md:right-3 p-1.5 md:p-2.5 rounded-full bg-white/90 text-gray-700 shadow-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300 hover:bg-brand-accent hover:text-white z-10">
          <Heart size={16} className="md:w-[18px] md:h-[18px]" />
        </button>
      </div>

      {/* Content */}
      <div className="p-3 md:p-5">
        <span className="text-[10px] md:text-xs font-bold text-brand-accent uppercase tracking-wider mb-1 md:mb-2 block">
          {product.category}
        </span>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-sm md:text-lg font-display font-semibold text-gray-900 mb-1 md:mb-2 truncate hover:text-brand-primary transition-colors">
            {product.name}
          </h3>
        </Link>
        <div className="flex items-center justify-between">
          <span className="text-base md:text-xl font-bold text-gray-900">
            ₹{product.price.toLocaleString()}
          </span>
          {product.oldPrice && (
             <span className="text-xs md:text-sm text-gray-400 line-through">
               ₹{product.oldPrice.toLocaleString()}
             </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
