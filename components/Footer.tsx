import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin, ArrowRight, Lock } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div>
             <Link to="/" className="flex flex-col items-start justify-center mb-6 group w-fit">
              <span className="font-serif text-3xl leading-none text-white font-bold tracking-tight">
                1704
              </span>
              <span className="font-sans text-[0.5rem] tracking-[0.4em] text-gray-400 font-medium uppercase">
                Avenue
              </span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium packaging solutions that elevate your brand. From custom boxes to eco-friendly bags, we print excellence.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-brand-primary hover:text-white transition-all">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-heading">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { label: 'Home', path: '/' },
                { label: 'Products', path: '/products' },
                { label: 'About Us', path: '/about' },
                { label: 'Services', path: '/services' },
                { label: 'Contact', path: '/contact' },
                { label: 'Get Quote', path: '/quote' },
              ].map((link) => (
                <li key={link.label}>
                  <Link to={link.path} className="text-gray-400 hover:text-brand-primary transition-colors flex items-center gap-2">
                    <ArrowRight size={14} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-heading">Products</h3>
            <ul className="space-y-3">
              {[
                'Gift Boxes',
                'Paper Bags',
                'Business Cards',
                'Labels & Stickers',
                'Banners & Signage',
                'Promotional Items'
              ].map((item) => (
                <li key={item}>
                  <Link to="/products" className="text-gray-400 hover:text-brand-primary transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 font-heading">Contact Us</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="text-brand-primary shrink-0 mt-1" size={18} />
                <span>123 Packaging St, Creative District,<br />New York, NY 10012</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Phone className="text-brand-primary shrink-0" size={18} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3 text-gray-400">
                <Mail className="text-brand-primary shrink-0" size={18} />
                <span>hello@1704avenue.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} 1704avenue. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm text-gray-500 items-center">
            <Link to="/admin" className="hover:text-white transition-colors flex items-center gap-1">
               <Lock size={12} /> Admin
            </Link>
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;