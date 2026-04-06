import React, { useState, useEffect } from 'react';
import { Menu, X, Landmark } from 'lucide-react';
import logo from '../assets/logo.ico';

const Navbar = ({ openForm }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Highlights', href: '#highlights' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'News', href: '#news' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-white/90 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center space-x-2 sm:space-x-4">
            <img src={logo} alt="logo" className="h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24 transition-all duration-300" />
            <span className={`text-xl sm:text-2xl font-bold tracking-tight transition-colors duration-300 ${isScrolled ? 'text-gray-900' : 'text-white'}`}>
              Trust Bridge Group
            </span>
          </div>
          
          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className={`font-medium hover:text-emerald-500 transition-colors ${isScrolled ? 'text-gray-700' : 'text-gray-100'}`}
              >
                {link.name}
              </a>
            ))}
            <button onClick={openForm} className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-2.5 rounded-full font-medium transition-all shadow-lg hover:shadow-emerald-600/30">
              Enquire Now
            </button>
          </div>

          {/* Mobile button */}
          <div className="md:hidden flex items-center">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className={isScrolled ? 'text-gray-900' : 'text-white'}
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white shadow-xl border-t border-gray-100 py-4 px-4 flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-gray-800 font-medium hover:text-emerald-600 px-2 py-1"
            >
              {link.name}
            </a>
          ))}
          <button onClick={() => { setIsOpen(false); openForm(); }} className="bg-emerald-600 text-white px-4 py-3 rounded-xl font-medium w-full mt-2">
            Enquire Now
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
