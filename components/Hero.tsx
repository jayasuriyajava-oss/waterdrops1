
import React from 'react';
import { Droplet } from 'lucide-react';
import { TAGLINE, BUSINESS_NAME } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&q=80&w=1920"
          alt="Water background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-transparent"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 bg-blue-100/20 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full text-white mb-6">
            <Droplet className="w-4 h-4" />
            <span className="text-sm font-semibold uppercase tracking-wider">Premium Quality</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
            {BUSINESS_NAME}
          </h1>
          <p className="text-xl md:text-2xl text-blue-50 mb-8 font-light italic">
            {TAGLINE}
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <a
              href="#order"
              className="bg-white text-blue-900 px-10 py-4 rounded-full text-lg font-bold hover:bg-blue-50 transition-all text-center"
            >
              Order Now
            </a>
            <a
              href="#contact"
              className="border-2 border-white text-white px-10 py-4 rounded-full text-lg font-bold hover:bg-white/10 transition-all text-center"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Wave shape divider */}
      <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block w-[calc(100%+1.3px)] h-[80px] fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V120H0V56.44Z"></path>
        </svg>
      </div>
    </section>
  );
};

export default Hero;
