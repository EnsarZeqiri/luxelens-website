
import React, { useState } from 'react';
import { SERVICE_PACKAGES } from '../constants';
import { getPropertyConsultation } from '../services/geminiService';
import { Sparkles, Loader2 } from 'lucide-react';
import { Link } from "react-router-dom";


const Services: React.FC = () => {
  const [propertyDesc, setPropertyDesc] = useState('');
  const [consultation, setConsultation] = useState('');
  const [loading, setLoading] = useState(false);

  const handleConsult = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!propertyDesc.trim()) return;
    setLoading(true);
    const result = await getPropertyConsultation(propertyDesc);
    setConsultation(result);
    setLoading(false);
  };

  return (
    <div className="pt-32 pb-24 animate-in fade-in duration-700">
      {/* Packages Section */}
      <section className="px-6 md:px-12 mb-24">
        <div className="max-w-7xl mx-auto">
          <header className="mb-16 text-center">
            <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold mb-4 block">The Collections</span>
            <h1 className="text-5xl md:text-6xl font-serif mb-8">Services & Pricing</h1>
            <p className="text-gray-500 max-w-2xl mx-auto">Investment in high-end visuals is the single most effective marketing tool for luxury listings.</p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {SERVICE_PACKAGES.map((pkg) => (
              <div 
                key={pkg.id} 
                className="bg-white p-12 flex flex-col items-center text-center shadow-sm hover:shadow-xl transition-all border border-transparent hover:border-[#D4AF37]/20 group"
              >
                <h3 className="text-2xl font-serif mb-4">{pkg.name}</h3>
                <p className="text-gray-400 text-sm mb-8 leading-relaxed italic">{pkg.description}</p>
                <div className="text-3xl font-serif text-[#1A1A1A] mb-8 group-hover:text-[#D4AF37] transition-colors">{pkg.price}</div>
                <ul className="w-full text-left space-y-4 mb-12 border-t border-gray-100 pt-8">
                  {pkg.features.map((feature, idx) => (
                    <li key={idx} className="text-xs uppercase tracking-widest flex items-center text-gray-600">
                      <span className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full mr-3"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
               <Link
  to="/order"
  state={{ serviceId: pkg.id }}
  className="mt-auto w-full py-4 text-xs uppercase tracking-widest font-bold border border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-all text-center block"
>
  Select Package
</Link>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Consultant Tool */}
      <section className="bg-[#1A1A1A] text-white py-24 px-6 md:px-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-center space-x-3 mb-6">
            <Sparkles className="text-[#D4AF37]" />
            <span className="text-[#D4AF37] uppercase tracking-widest text-xs font-bold">AI Property Consultant</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-serif text-center mb-10">Not sure which package fits your listing?</h2>
          <p className="text-gray-400 text-center mb-12">Describe your property below, and our AI consultant will analyze your needs based on luxury market standards.</p>
          
          <form onSubmit={handleConsult} className="mb-12">
            <textarea 
              value={propertyDesc}
              onChange={(e) => setPropertyDesc(e.target.value)}
              placeholder="e.g., A 5-bedroom waterfront villa in Malibu with glass walls, an infinity pool, and custom hardwood interiors..."
              className="w-full bg-[#2A2A2A] border-none text-white p-6 min-h-[150px] mb-6 focus:ring-1 focus:ring-[#D4AF37] outline-none"
            />
            <button 
              disabled={loading}
              className="w-full bg-[#D4AF37] text-black py-4 uppercase tracking-widest font-bold text-sm flex items-center justify-center space-x-3 hover:bg-[#C49F27] transition-all disabled:opacity-50"
            >
              {loading ? (
                <><Loader2 className="animate-spin" size={18} /> <span>Analyzing Property...</span></>
              ) : (
                <span>Generate Expert Recommendation</span>
              )}
            </button>
          </form>

          {consultation && (
            <div className="bg-white text-black p-8 md:p-12 animate-in slide-in-from-top-4 duration-500">
              <div className="prose prose-sm max-w-none">
                <div dangerouslySetInnerHTML={{ __html: consultation.replace(/\n/g, '<br/>') }} />
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Services;
