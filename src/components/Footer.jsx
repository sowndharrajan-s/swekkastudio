import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Facebook, Mail, Phone, MapPin, Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-bg-secondary pt-20 pb-10 border-t border-gray-200">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <h3 className="text-2xl font-display font-bold text-brand-primary">Swekka Studio</h3>
            <p className="text-gray-500 leading-relaxed">
              Turn Your Memories Into Art. Defaulting to excellence, we craft personalized gifts that capture emotions forever.
            </p>
          </div>
          
          {/* Collections */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Collections</h4>
            <ul className="space-y-3">
              {[
                { name: 'Photo Frames', path: '/shop?category=frames' },
                { name: 'Oil Smudge Paintings', path: '/shop?category=paintings' },
                { name: 'Illusion Lamps', path: '/shop?category=lamps' },
                { name: 'Wooden Plaques', path: '/shop?category=plaques' }
              ].map((item) => (
                <li key={item.name}>
                  <Link 
                    to={item.path} 
                    className="text-gray-500 hover:text-brand-accent transition-colors block py-1"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="https://wa.me/916374151807" className="flex items-center gap-3 text-gray-500 hover:text-brand-accent transition-colors">
                  <Phone size={18} />
                  <span>+91 63741 51807</span>
                </a>
              </li>
              <li>
                <a href="mailto:hello@swekkastudio.com" className="flex items-center gap-3 text-gray-500 hover:text-brand-accent transition-colors">
                  <Mail size={18} />
                  <span>hello@swekkastudio.com</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-500">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>Studio Location, City, India</span>
              </li>
            </ul>
          </div>

          {/* Socials */}
          <div>
            <h4 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all shadow-sm">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-brand-accent hover:text-white hover:border-brand-accent transition-all shadow-sm">
                <Facebook size={20} />
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom */}
        <div className="border-t border-gray-200 pt-8 text-center md:flex md:justify-between md:items-center">
          <p className="text-gray-500 text-sm">
            &copy; {currentYear} Swekka Studio. All rights reserved.
          </p>
          <p className="text-gray-500 text-sm flex items-center justify-center gap-2 mt-4 md:mt-0">
            Designed with <Heart size={14} className="text-red-500 fill-red-500" /> for Creators
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
