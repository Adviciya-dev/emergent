import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';
import { ArrowRight, Shield, Award, Gem } from 'lucide-react';

const Hero = ({ goldPrice, silverPrice }) => {
  return (
    <section className="relative min-h-screen bg-black pt-24 md:pt-32 overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Gold particles */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-2 h-2 bg-yellow-500 rounded-full animate-pulse" />
          <div className="absolute top-40 right-20 w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-100" />
          <div className="absolute top-60 left-1/4 w-2 h-2 bg-yellow-600 rounded-full animate-pulse delay-200" />
          <div className="absolute bottom-40 right-1/3 w-2 h-2 bg-yellow-500 rounded-full animate-pulse delay-300" />
          <div className="absolute bottom-60 left-1/3 w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-150" />
        </div>
        {/* Radial gradient */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-radial from-yellow-900/20 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-gradient-radial from-yellow-800/10 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[85vh]">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-6">
              <Gem className="w-4 h-4 text-yellow-500" />
              <span className="text-yellow-500 text-sm font-medium">Premium Bullion Dealer</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 font-['Playfair_Display']">
              <span className="text-white">Trusted </span>
              <span className="gold-text">Gold & Silver</span>
              <br />
              <span className="text-white">Bullion in the </span>
              <span className="gold-text">UAE</span>
            </h1>
            
            <p className="text-gray-400 text-lg md:text-xl mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Buy, sell, and invest in certified gold with confidence, transparency, and security at Tora Bullion.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/products">
                <Button className="gold-button px-8 py-6 text-lg rounded-full group">
                  View Gold Prices
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="border-2 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 px-8 py-6 text-lg rounded-full transition-all duration-300">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold gold-text font-['Playfair_Display']">15+</p>
                <p className="text-gray-500 text-sm mt-1">Years Experience</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold gold-text font-['Playfair_Display']">5000+</p>
                <p className="text-gray-500 text-sm mt-1">Happy Clients</p>
              </div>
              <div className="text-center lg:text-left">
                <p className="text-3xl md:text-4xl font-bold gold-text font-['Playfair_Display']">100%</p>
                <p className="text-gray-500 text-sm mt-1">Pure Gold</p>
              </div>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              {/* Glowing ring */}
              <div className="absolute inset-0 rounded-full border-2 border-yellow-500/30 animate-pulse-glow" />
              <div className="absolute inset-4 rounded-full border border-yellow-500/20" />
              <div className="absolute inset-8 rounded-full border border-yellow-500/10" />
              
              {/* Gold Image */}
              <div className="absolute inset-12 rounded-3xl overflow-hidden gold-glow">
                <img
                  src="https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&h=600&fit=crop"
                  alt="Gold Bullion"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
              
              {/* Floating Price Cards */}
              <div className="absolute -bottom-4 -left-4 premium-card rounded-2xl p-4 gold-glow-hover animate-float z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full gold-shimmer flex items-center justify-center">
                    <span className="text-black font-bold">Au</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Live Gold Price</p>
                    <p className="font-bold text-yellow-500 text-lg">${goldPrice?.toFixed(2) || '---'}</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 premium-card rounded-2xl p-4 gold-glow-hover animate-float z-20" style={{ animationDelay: '1s' }}>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center">
                    <span className="text-black font-bold">Ag</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Live Silver Price</p>
                    <p className="font-bold text-gray-300 text-lg">${silverPrice?.toFixed(2) || '---'}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#0a0a0a"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
