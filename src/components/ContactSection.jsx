import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const ContactSection = () => {
  return (
    <section className="py-20 bg-bg-primary relative" id="contact">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Info */}
          <div className="space-y-8">
            <h2 className="text-5xl md:text-6xl font-display font-bold text-brand-primary leading-tight">
              Let's Create <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-purple-400">Together</span>
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed max-w-md">
              Ready to turn your memories into timeless art? Reach out to us for custom orders and collaborations.
            </p>
            
            <div className="space-y-6 pt-4">
              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-brand-accent">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Studio</p>
                  <p className="font-medium">123 Art Avenue, Design District</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-brand-accent">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Phone</p>
                  <p className="font-medium">+91 63741 51807</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-gray-700">
                <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-brand-accent">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-500 uppercase tracking-wider">Email</p>
                  <p className="font-medium">hello@swekkastudio.com</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* Form */}
          <div className="bg-white p-8 md:p-10 rounded-3xl border border-gray-100 shadow-xl">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input 
                  type="text" 
                  placeholder="Your Name" 
                  className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 text-brand-primary placeholder:text-gray-400 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors"
                />
              </div>
              <div>
                 <input 
                   type="email" 
                   placeholder="Email Address" 
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 text-brand-primary placeholder:text-gray-400 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors"
                 />
              </div>
              <div>
                 <textarea 
                   placeholder="Tell us about your vision..." 
                   rows="4" 
                   className="w-full bg-gray-50 border border-gray-200 rounded-xl px-6 py-4 text-brand-primary placeholder:text-gray-400 focus:outline-none focus:border-brand-accent focus:bg-white transition-colors resize-none"
                 ></textarea>
              </div>
              <button type="submit" className="btn btn-primary w-full py-4 text-lg shadow-lg shadow-brand-accent/20">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
