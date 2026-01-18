
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24 animate-in fade-in duration-700">
      {/* Narrative Section */}
      <section className="px-6 md:px-12 mb-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4 block">The Studio</span>
            <h1 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">Mastery of Light & Form</h1>
            <p className="text-gray-600 text-lg leading-relaxed mb-8">
Founded in 2012 by a team of passionate Albanian architecture enthusiasts, LuxeLens was created with one clear purpose: to capture the true character of every space. We believe real estate photography is not just about showing rooms, but about telling an honest visual story that reflects the soul of each property.            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              Our team consists of classically trained photographers and digital artists who specialize in advanced lighting techniques and precise post-production. We treat every home as a masterpiece, ensuring that the visual marketing reflects the exceptional quality of the property itself.
            </p>
          </div>
          <div className="relative aspect-[4/5] overflow-hidden shadow-2xl">
            <img 
              src="https://picsum.photos/id/445/800/1000" 
              alt="Marcus Sterling in Studio" 
              className="w-full h-full object-cover"
            />
            <div className="absolute -bottom-8 -left-8 bg-[#D4AF37] p-10 hidden md:block">
              <p className="text-white text-3xl font-serif">12+</p>
              <p className="text-black text-xs uppercase tracking-widest font-bold">Years of Excellence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="bg-white py-24 px-6 md:px-12 border-t border-gray-100">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16">
            <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4 block text-center">The Visionaries</span>
            <h2 className="text-4xl font-serif text-center mb-12">The Minds Behind the Lens</h2>
          </header>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { name: 'Arben Krasniqi', role: 'Lead Photographer & Founder', img: 'https://picsum.photos/id/64/400/500' },
              { name: 'Besnik Berisha', role: 'Head of Post-Production', img: 'https://picsum.photos/id/65/400/500' },
              { name: 'Ilir Gashi', role: 'Director of Drone Operations', img: 'https://picsum.photos/id/91/400/500' },
            ].map((member, idx) => (
              <div key={idx} className="group cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden mb-6 grayscale hover:grayscale-0 transition-all duration-700">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <h3 className="text-2xl font-serif mb-1">{member.name}</h3>
                <p className="text-[#D4AF37] text-xs uppercase tracking-widest font-bold">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy Section */}
      <section className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-serif mb-12">"We don't just photograph homes; we photograph the life that happens within them."</h2>
          <div className="w-24 h-px bg-[#D4AF37] mx-auto"></div>
        </div>
      </section>
    </div>
  );
};

export default About;
