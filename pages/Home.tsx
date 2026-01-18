
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Camera, Target, Clock, Award } from 'lucide-react';

const Home: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Hero Section */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/405/1920/1080" 
            alt="Luxury Modern Mansion" 
            className="w-full h-full object-cover scale-105 animate-pulse-slow"
            style={{ animation: 'slow-zoom 20s infinite alternate' }}
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 text-center text-white px-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-serif mb-6 leading-tight">
            Visual Excellence for the World's <span className="italic">Finest Properties</span>
          </h1>
          <p className="text-lg md:text-xl font-light mb-10 tracking-wide text-gray-200 uppercase">
            Artistic Architecture | Precision Interiors | Cinematic Perspectives
          </p>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6">
            <Link 
              to="/portfolio" 
              className="group flex items-center space-x-2 bg-white text-black px-8 py-4 text-sm uppercase tracking-widest font-bold hover:bg-[#D4AF37] hover:text-white transition-all"
            >
              <span>View Portfolio</span>
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/order" 
              className="border border-white text-white px-8 py-4 text-sm uppercase tracking-widest font-bold hover:bg-white hover:text-black transition-all"
            >
              Book a Service
            </Link>
          </div>
        </div>
      </section>

      {/* Philosophies */}
      <section className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 text-center">
          <div className="flex flex-col items-center">
            <div className="mb-6 text-[#D4AF37]"><Camera size={32} /></div>
            <h3 className="text-lg font-serif mb-3">Superior Optics</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Utilizing ultra-wide tilt-shift lenses and full-frame sensors for distortion-free perfection.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="mb-6 text-[#D4AF37]"><Target size={32} /></div>
            <h3 className="text-lg font-serif mb-3">Architectural Focus</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Every shot is composed to honor the architect's intent and the developer's vision.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="mb-6 text-[#D4AF37]"><Clock size={32} /></div>
            <h3 className="text-lg font-serif mb-3">Rapid Delivery</h3>
            <p className="text-sm text-gray-500 leading-relaxed">24 to 48 hour turnaround on all luxury collections, because high-end real estate never sleeps.</p>
          </div>
          <div className="flex flex-col items-center">
            <div className="mb-6 text-[#D4AF37]"><Award size={32} /></div>
            <h3 className="text-lg font-serif mb-3">Proven Impact</h3>
            <p className="text-sm text-gray-500 leading-relaxed">Our imagery is scientifically shown to increase engagement by up to 300% on premium portals.</p>
          </div>
        </div>
      </section>

      {/* Featured Teaser */}
      <section className="bg-[#1A1A1A] text-white py-24 flex flex-col md:flex-row items-center">
        <div className="w-full md:w-1/2 overflow-hidden h-[400px] md:h-[600px]">
          <img 
            src="https://picsum.photos/id/122/1000/1200" 
            className="w-full h-full object-cover transition-transform duration-700 hover:scale-110" 
            alt="Interior Detail"
          />
        </div>
        <div className="w-full md:w-1/2 p-12 md:p-24 flex flex-col justify-center">
          <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4">Our Narrative</span>
          <h2 className="text-4xl md:text-5xl font-serif mb-8 leading-tight">Every Property Tells a Different Story</h2>
          <p className="text-gray-400 text-lg leading-relaxed mb-10">
            We don't just "take pictures." We curate a visual identity for each estate, capturing the nuances of light, the rhythm of spaces, and the lifestyle promised by every square foot.
          </p>
          <Link to="/about" className="text-[#D4AF37] uppercase tracking-widest text-sm font-bold border-b border-[#D4AF37] pb-1 self-start hover:text-white hover:border-white transition-all">
            Learn More About Our Craft
          </Link>
        </div>
      </section>

      <style>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.15); }
        }
      `}</style>
    </div>
  );
};

export default Home;
