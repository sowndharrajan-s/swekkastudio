import React, { useState } from 'react';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your enquiry! We will get back to you shortly.');
  };

  return (
    <div className="min-h-screen pt-32 pb-20 container mx-auto px-4 md:px-8">
      <div className="text-center mb-16">
        <h1 className="text-6xl md:text-8xl font-display font-bold text-brand-primary mb-6">Contact.</h1>
        <p className="text-xl text-gray-500">Get in touch with our studio.</p>
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 max-w-6xl mx-auto">
        {/* Contact Info */}
        <div className="space-y-10">
          <div>
            <h3 className="text-3xl font-bold text-brand-primary mb-8">The Studio</h3>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-gray-600">
                <MapPin className="text-brand-accent mt-1" size={24} />
                <span className="text-lg">123 Creative Street, Art District<br />City, State, India</span>
              </li>
              <li className="flex items-center gap-4 text-gray-600">
                <Phone className="text-brand-accent" size={24} />
                <span className="text-lg">+91 63741 51807</span>
              </li>
              <li className="flex items-center gap-4 text-gray-600">
                <Mail className="text-brand-accent" size={24} />
                <span className="text-lg">hello@swekkastudio.com</span>
              </li>
            </ul>
          </div>
          
          <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-lg">
            <h4 className="text-xl font-bold text-brand-primary mb-4">Quick Chat?</h4>
            <p className="text-gray-500 mb-6">Connect with us heavily on WhatsApp for customized orders.</p>
            <a 
              href="https://wa.me/916374151807" 
              className="btn btn-primary w-full flex items-center justify-center gap-3"
            >
              <MessageCircle size={20} />
              Buy on WhatsApp
            </a>
          </div>
        </div>

        {/* Enquiry Form */}
        <div className="bg-white p-8 md:p-12 rounded-3xl border border-gray-100 shadow-xl">
          <h3 className="text-2xl font-bold text-brand-primary mb-8">Send an Enquiry</h3>
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="relative group">
              <input 
                type="text" 
                name="name" 
                placeholder="NAME" 
                required 
                value={formData.name}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-300 py-3 text-brand-primary placeholder:text-gray-400 focus:outline-none focus:border-brand-accent transition-colors text-lg tracking-wide"
              />
            </div>
            <div className="relative group">
              <input 
                type="email" 
                name="email" 
                placeholder="EMAIL" 
                required 
                value={formData.email}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-300 py-3 text-brand-primary placeholder:text-gray-400 focus:outline-none focus:border-brand-accent transition-colors text-lg tracking-wide"
              />
            </div>
            <div className="relative group">
              <textarea 
                name="message" 
                rows="3" 
                placeholder="MESSAGE" 
                required
                value={formData.message}
                onChange={handleChange}
                className="w-full bg-transparent border-b border-gray-300 py-3 text-brand-primary placeholder:text-gray-400 focus:outline-none focus:border-brand-accent transition-colors text-lg tracking-wide resize-none font-sans"
              ></textarea>
            </div>
            <button type="submit" className="btn btn-primary w-full py-4 uppercase tracking-widest text-sm transition-colors shadow-lg shadow-brand-accent/20">
              Send Enquiry
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
