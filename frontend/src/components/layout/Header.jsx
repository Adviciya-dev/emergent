import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, ShoppingCart, User, Search, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

const Header = ({ cartCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/95 backdrop-blur-lg shadow-lg shadow-yellow-900/10' : 'bg-transparent'}`}>
      {/* Top bar */}
      <div className={`hidden md:flex items-center justify-between px-6 py-2 border-b transition-all duration-500 ${scrolled ? 'border-yellow-500/10' : 'border-transparent'}`}>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2 text-yellow-500/80 text-sm">
            <Phone className="w-4 h-4" />
            +971 4 226 4000
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span className="text-gray-500 text-sm">Dubai Gold Souk, Deira, UAE</span>
        </div>
      </div>

      {/* Main header */}
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="relative">
            <svg className="w-10 h-10 text-yellow-500 group-hover:text-yellow-400 transition-colors" viewBox="0 0 100 80" fill="currentColor">
              <path d="M50 0C45 0 40 5 35 10C30 15 25 20 20 25C15 30 10 35 5 40C0 45 0 50 5 55C10 60 20 60 30 55C35 52 40 48 45 45C50 42 55 40 60 40C65 40 70 42 75 45C80 48 85 52 90 55C95 58 100 55 100 50C100 45 95 40 90 35C85 30 80 25 75 20C70 15 65 10 60 5C55 0 50 0 50 0Z" />
              <circle cx="35" cy="30" r="8" />
              <circle cx="65" cy="30" r="8" />
            </svg>
          </div>
          <span className="gold-text text-2xl tracking-[0.3em] font-['Playfair_Display'] font-semibold">TORA</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`relative py-2 text-sm uppercase tracking-wider transition-colors duration-300 ${
                isActive(link.path) 
                  ? 'text-yellow-500' 
                  : 'text-gray-400 hover:text-yellow-500'
              }`}
            >
              {link.name}
              {isActive(link.path) && (
                <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-yellow-500 rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="text-gray-400 hover:text-yellow-500 transition-colors p-2">
            <Search className="w-5 h-5" />
          </button>
          
          <Link to="/cart" className="relative text-gray-400 hover:text-yellow-500 transition-colors p-2">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full gold-shimmer text-black text-xs flex items-center justify-center font-bold">
                {cartCount}
              </span>
            )}
          </Link>
          
          <Link to="/account" className="hidden md:block text-gray-400 hover:text-yellow-500 transition-colors p-2">
            <User className="w-5 h-5" />
          </Link>

          {/* Mobile menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-yellow-500 hover:bg-yellow-500/10">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-black border-l border-yellow-500/20">
              <div className="flex flex-col h-full pt-8">
                <Link to="/" className="flex items-center gap-3 mb-8" onClick={() => setIsOpen(false)}>
                  <svg className="w-10 h-10 text-yellow-500" viewBox="0 0 100 80" fill="currentColor">
                    <path d="M50 0C45 0 40 5 35 10C30 15 25 20 20 25C15 30 10 35 5 40C0 45 0 50 5 55C10 60 20 60 30 55C35 52 40 48 45 45C50 42 55 40 60 40C65 40 70 42 75 45C80 48 85 52 90 55C95 58 100 55 100 50C100 45 95 40 90 35C85 30 80 25 75 20C70 15 65 10 60 5C55 0 50 0 50 0Z" />
                    <circle cx="35" cy="30" r="8" />
                    <circle cx="65" cy="30" r="8" />
                  </svg>
                  <span className="gold-text text-xl tracking-[0.3em] font-['Playfair_Display']">TORA</span>
                </Link>
                <nav className="flex flex-col gap-2">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className={`py-3 px-4 rounded-lg transition-all ${
                        isActive(link.path)
                          ? 'bg-yellow-500/10 text-yellow-500 border-l-2 border-yellow-500'
                          : 'text-gray-400 hover:bg-yellow-500/5 hover:text-yellow-500'
                      }`}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto pb-8">
                  <p className="text-yellow-500/60 text-sm">Dubai Gold Souk, Deira, UAE</p>
                  <p className="text-yellow-500 text-sm mt-2">+971 4 226 4000</p>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
