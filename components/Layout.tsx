
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Instagram, Facebook, Mail, Phone } from 'lucide-react';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Testimonials', path: '/testimonials' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA]">
      {/* Navigation */}
      <nav 
        className={`
  fixed w-full z-50
  transition-all duration-300
  px-6 md:px-12
  ${isScrolled ? 'py-3' : 'py-4'}

  backdrop-blur-lg backdrop-saturate-150
  border border-white/30
 

  ${isScrolled
    ? 'bg-white/90 shadow-md'
    : 'bg-white/10 shadow-none'}
`}

      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link to="/" className="text-2xl font-serif font-bold tracking-tighter text-[#1A1A1A]">
            LUXELENS
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                className={`text-sm uppercase tracking-widest transition-colors hover:text-[#D4AF37] ${
                  location.pathname === link.path ? 'text-[#D4AF37] font-medium' : 'text-[#1A1A1A]'
                }`}
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/order" 
              className="bg-[#1A1A1A] text-white px-6 py-2 text-sm uppercase tracking-widest hover:bg-[#333] transition-all"
            >
              Order Now
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t p-6 flex flex-col space-y-4 shadow-xl">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path}
                onClick={() => setIsMenuOpen(false)}
                className="text-lg font-serif"
              >
                {link.name}
              </Link>
            ))}
            <Link 
              to="/order" 
              onClick={() => setIsMenuOpen(false)}
              className="bg-[#1A1A1A] text-white px-6 py-3 text-center text-sm uppercase tracking-widest"
            >
              Order Service
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#1A1A1A] text-white py-16 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="col-span-1 md:col-span-1">
            <h3 className="text-2xl font-serif font-bold mb-6 tracking-tighter">LUXELENS</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Capturing the soul of luxury properties with precision, artistry, and a deep understanding of architectural narrative.
            </p>
            <div className="flex space-x-4">
              <Instagram size={20} className="cursor-pointer hover:text-[#D4AF37] transition-colors" />
              <Facebook size={20} className="cursor-pointer hover:text-[#D4AF37] transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-gray-500">Navigation</h4>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="hover:text-[#D4AF37] transition-colors">Home</Link></li>
              <li><Link to="/portfolio" className="hover:text-[#D4AF37] transition-colors">Portfolio</Link></li>
              <li><Link to="/services" className="hover:text-[#D4AF37] transition-colors">Services</Link></li>
              <li><Link to="/about" className="hover:text-[#D4AF37] transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest font-bold mb-6 text-gray-500">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail size={16} /> <span>hello@luxelens.com</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone size={16} /> <span>+38345895892</span>
              </li>
              <li className="text-gray-400 italic">Prishtina | Prizreni | Ferizaj</li>
            </ul>
          </div>

          
        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-gray-800 text-center text-xs text-gray-500 tracking-widest uppercase">
          &copy; {new Date().getFullYear()} LuxeLens Studios. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
