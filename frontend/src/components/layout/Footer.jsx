import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-[#1e2a45] text-white">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div>
            <div className="flex flex-col items-start mb-6">
              <svg className="w-12 h-12 text-white" viewBox="0 0 100 80" fill="currentColor">
                <path d="M50 0C45 0 40 5 35 10C30 15 25 20 20 25C15 30 10 35 5 40C0 45 0 50 5 55C10 60 20 60 30 55C35 52 40 48 45 45C50 42 55 40 60 40C65 40 70 42 75 45C80 48 85 52 90 55C95 58 100 55 100 50C100 45 95 40 90 35C85 30 80 25 75 20C70 15 65 10 60 5C55 0 50 0 50 0Z" />
                <circle cx="35" cy="30" r="8" />
                <circle cx="65" cy="30" r="8" />
              </svg>
              <span className="text-white text-xl tracking-[0.3em] font-light mt-2">TORA</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed">
              Tora Bullion is one of Dubai's trusted gold & silver bullion dealers, providing high-quality products that meet global refinery standards.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Products', 'Services', 'About Us', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-white/70 hover:text-amber-400 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Products</h4>
            <ul className="space-y-3">
              {['Gold Bars', 'Gold Coins', 'Silver Bars', 'Silver Coins', 'PAMP Bars'].map((item) => (
                <li key={item}>
                  <Link
                    to="/products"
                    className="text-white/70 hover:text-amber-400 transition-colors text-sm"
                  >
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 text-amber-400">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-white/70 text-sm">Dubai Gold Souk, Deira, Dubai, UAE</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span className="text-white/70 text-sm">+971 4 226 4000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-amber-400 flex-shrink-0" />
                <span className="text-white/70 text-sm">info@torabullion.com</span>
              </li>
            </ul>
            
            {/* Social Links */}
            <div className="flex items-center gap-4 mt-6">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-amber-500 transition-colors duration-300"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/60 text-sm">
            © 2025 Tora Bullion. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-white/60 hover:text-white text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-white/60 hover:text-white text-sm transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
