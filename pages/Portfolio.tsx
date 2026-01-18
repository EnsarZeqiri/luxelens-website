
import React, { useState } from 'react';
import { PORTFOLIO_IMAGES } from '../constants';
import { PropertyImage } from '../types';

const Portfolio: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Interior' | 'Exterior' | 'Drone' | 'Night'>('All');
  const [selectedImage, setSelectedImage] = useState<PropertyImage | null>(null);

  const categories: ('All' | 'Interior' | 'Exterior' | 'Drone' | 'Night')[] = [
    'All', 'Interior', 'Exterior', 'Drone', 'Night'
  ];

  const filteredImages = filter === 'All' 
    ? PORTFOLIO_IMAGES 
    : PORTFOLIO_IMAGES.filter(img => img.category === filter);

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="max-w-7xl mx-auto">
        <header className="mb-16 text-center">
          <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4 block">The Gallery</span>
          <h1 className="text-5xl md:text-6xl font-serif mb-8">Curated Collections</h1>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 text-xs uppercase tracking-widest border transition-all ${
                  filter === cat 
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]' 
                  : 'bg-transparent text-gray-500 border-gray-200 hover:border-[#D4AF37] hover:text-[#D4AF37]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((img) => (
            <div 
              key={img.id} 
              className="group relative cursor-pointer overflow-hidden aspect-[3/2]"
              onClick={() => setSelectedImage(img)}
            >
              <img 
                src={img.url} 
                alt={img.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                <span className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold mb-2">{img.category}</span>
                <h3 className="text-white text-xl font-serif">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 md:p-12 animate-in fade-in duration-300"
          onClick={() => setSelectedImage(null)}
        >
          <button className="absolute top-8 right-8 text-white text-3xl font-light hover:text-[#D4AF37]">&times;</button>
          <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
            <img 
              src={selectedImage.url} 
              alt={selectedImage.title} 
              className="w-full h-auto max-h-[80vh] object-contain shadow-2xl"
            />
            <div className="mt-6 text-center text-white">
              <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold block mb-2">{selectedImage.category}</span>
              <h2 className="text-2xl font-serif">{selectedImage.title}</h2>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
