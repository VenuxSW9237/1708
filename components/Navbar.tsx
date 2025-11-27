import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import { NAV_LINKS } from '../constants';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex flex-col items-center justify-center z-50 group">
            <span className="font-serif text-4xl leading-none text-brand-primary font-bold tracking-tight group-hover:text-brand-dark transition-colors">
              1704
            </span>
            <span className="font-sans text-[0.6rem] tracking-[0.4em] text-gray-500 font-medium group-hover:text-brand-primary transition-colors uppercase">
              Avenue
            </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`text-sm font-medium transition-colors hover:text-brand-primary ${
                    location.pathname === link.path ? 'text-brand-primary' : 'text-gray-600'
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="flex items-center gap-4 border-l pl-6 border-gray-200">
              <button className="text-gray-500 hover:text-brand-primary transition-colors">
                <Search size={20} />
              </button>
              <Link to="/quote">
                <Button variant="primary" size="sm">Get Quote</Button>
              </Link>
            </div>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden z-50 text-gray-800"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 bg-white z-40 transition-transform duration-300 ease-in-out transform ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:hidden pt-24 px-6`}>
        <div className="flex flex-col gap-6 text-center">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xl font-medium ${
                location.pathname === link.path ? 'text-brand-primary' : 'text-gray-800'
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="border-t border-gray-100 pt-6 mt-2 flex flex-col gap-4">
             <Link to="/quote" className="w-full">
                <Button variant="primary" fullWidth>Get a Quote</Button>
             </Link>
             <div className="flex items-center justify-center gap-2 text-gray-500">
                <Search size={18} />
                <span>Search</span>
             </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;