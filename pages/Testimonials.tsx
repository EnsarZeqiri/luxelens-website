
import React from 'react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

const Testimonials: React.FC = () => {
  return (
    <div className="pt-32 pb-24 px-6 md:px-12 animate-in fade-in duration-700">
      <div className="max-w-7xl mx-auto">
        <header className="mb-24 text-center">
          <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4 block">Kind Words</span>
          <h1 className="text-5xl md:text-6xl font-serif mb-8">Client Stories</h1>
          <p className="text-gray-500 max-w-2xl mx-auto italic">"Architecture is music in space, and LuxeLens knows how to conduct the symphony."</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className="relative bg-white border border-gray-100 p-12 shadow-sm flex flex-col">
              <Quote className="absolute top-8 left-8 text-gray-100" size={64} />
              <div className="relative z-10">
                <p className="text-lg leading-relaxed text-[#1A1A1A] mb-10 italic">"{t.content}"</p>
                <div className="mt-auto">
                  <h4 className="font-serif text-xl">{t.name}</h4>
                  <p className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold mt-1">{t.role}</p>
                  <p className="text-gray-400 text-xs mt-2 italic">{t.property}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Bar */}
        <div className="mt-32 pt-24 border-t border-gray-200">
          <p className="text-center text-xs uppercase tracking-widest font-bold text-gray-400 mb-12">Trusted by Industry Leaders</p>
          <div className="flex flex-wrap justify-center items-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
            <span className="text-3xl font-serif font-bold italic tracking-tighter">Sotheby's</span>
            <span className="text-3xl font-serif font-bold italic tracking-tighter">Knight Frank</span>
            <span className="text-3xl font-serif font-bold italic tracking-tighter">Christie's</span>
            <span className="text-3xl font-serif font-bold italic tracking-tighter">Compass</span>
            <span className="text-3xl font-serif font-bold italic tracking-tighter">The Agency</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
