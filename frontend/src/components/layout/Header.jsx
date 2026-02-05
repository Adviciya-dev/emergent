import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ShoppingCart, User, Search, Phone } from 'lucide-react';
import { Button } from '../ui/button';
import { Sheet, SheetContent, SheetTrigger } from '../ui/sheet';

const Header = ({ cartCount = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#2B3A5C] shadow-lg">
      {/* Top bar */}
      <div className="hidden md:flex items-center justify-between px-6 py-2 bg-[#1e2a45] text-white/80 text-sm">
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-2">
            <Phone className="w-4 h-4" />
            +971 4 226 4000
          </span>
        </div>
        <div className="flex items-center gap-4">
          <span>Dubai Gold Souk, Deira, UAE</span>
        </div>
      </div>

      {/* Main header */}
      <div className="flex items-center justify-between px-4 md:px-8 py-4">
        {/* Logo */}
        <Link to="/" className="flex flex-col items-center">
          <svg className="w-12 h-12 text-white" viewBox="0 0 100 80" fill="currentColor">
            <path d="M50 0C45 0 40 5 35 10C30 15 25 20 20 25C15 30 10 35 5 40C0 45 0 50 5 55C10 60 20 60 30 55C35 52 40 48 45 45C50 42 55 40 60 40C65 40 70 42 75 45C80 48 85 52 90 55C95 58 100 55 100 50C100 45 95 40 90 35C85 30 80 25 75 20C70 15 65 10 60 5C55 0 50 0 50 0Z" />
            <circle cx="35" cy="30" r="8" />
            <circle cx="65" cy="30" r="8" />
          </svg>
          <span className="text-white text-xl tracking-[0.3em] font-light mt-1">TORA</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="text-white/90 hover:text-white transition-colors duration-200 text-sm uppercase tracking-wider"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="text-white/80 hover:text-white transition-colors p-2">
            <Search className="w-5 h-5" />
          </button>
          
          <Link to="/cart" className="relative text-white/80 hover:text-white transition-colors p-2">
            <ShoppingCart className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-amber-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          
          <Link to="/account" className="hidden md:block text-white/80 hover:text-white transition-colors p-2">
            <User className="w-5 h-5" />
          </Link>

          {/* Mobile menu */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild className="lg:hidden">
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-[#2B3A5C] border-none">
              <div className="flex flex-col h-full pt-8">
                <nav className="flex flex-col gap-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      to={link.path}
                      onClick={() => setIsOpen(false)}
                      className="text-white/90 hover:text-white transition-colors text-lg py-2 border-b border-white/10"
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <div className="mt-auto pb-8">
                  <p className="text-white/60 text-sm">Dubai Gold Souk, Deira, UAE</p>
                  <p className="text-white/60 text-sm mt-2">+971 4 226 4000</p>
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
