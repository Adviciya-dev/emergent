import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Instagram, Linkedin, Twitter, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-black border-t border-yellow-500/10">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Logo & About */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <svg className="w-10 h-10 text-yellow-500" viewBox="0 0 100 80" fill="currentColor">
                <path d="M50 0C45 0 40 5 35 10C30 15 25 20 20 25C15 30 10 35 5 40C0 45 0 50 5 55C10 60 20 60 30 55C35 52 40 48 45 45C50 42 55 40 60 40C65 40 70 42 75 45C80 48 85 52 90 55C95 58 100 55 100 50C100 45 95 40 90 35C85 30 80 25 75 20C70 15 65 10 60 5C55 0 50 0 50 0Z" />
                <circle cx="35" cy="30" r="8" />
                <circle cx="65" cy="30" r="8" />
              </svg>
              <span className="gold-text text-xl tracking-[0.3em] font-['Playfair_Display']">TORA</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Tora Bullion is one of Dubai's trusted gold & silver bullion dealers, providing high-quality products that meet global refinery standards.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 gold-text font-['Playfair_Display']">Quick Links</h4>
            <ul className="space-y-3">
              {['Home', 'Products', 'Services', 'About Us', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={`/${item.toLowerCase().replace(' ', '-')}`}
                    className="text-gray-500 hover:text-yellow-500 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h4 className="text-lg font-semibold mb-6 gold-text font-['Playfair_Display']">Products</h4>
            <ul className="space-y-3">
              {['Gold Bars', 'Gold Coins', 'Silver Bars', 'Silver Coins', 'PAMP Bars'].map((item) => (
                <li key={item}>
                  <Link
                    to="/products"
                    className="text-gray-500 hover:text-yellow-500 transition-colors text-sm flex items-center gap-2 group"
                  >
                    <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-6 gold-text font-['Playfair_Display']">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <span className="text-gray-500 text-sm">Dubai Gold Souk, Deira, Dubai, UAE</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                <span className="text-gray-500 text-sm">+971 4 226 4000</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-yellow-500 flex-shrink-0" />
                <span className="text-gray-500 text-sm">info@torabullion.com</span>
              </li>
            </ul>
            
            {/* Social Links */}
            <div className="flex items-center gap-3 mt-6">
              {[Facebook, Instagram, Twitter, Linkedin].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full border border-yellow-500/30 flex items-center justify-center text-yellow-500/60 hover:bg-yellow-500 hover:text-black hover:border-yellow-500 transition-all duration-300"
                >
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-yellow-500/10 mt-12 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-600 text-sm">
            © 2025 Tora Bullion. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link to="/privacy" className="text-gray-600 hover:text-yellow-500 text-sm transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-gray-600 hover:text-yellow-500 text-sm transition-colors">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
