import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-[#2B3A5C] pt-24 md:pt-32 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.4%22%3E%3Ccircle%20cx%3D%223%22%20cy%3D%223%22%20r%3D%223%22%2F%3E%3C%2Fg%3E%3C%2Fg%3E%3C%2Fsvg%3E')]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Trusted Gold and Silver Bullion{' '}
              <span className="text-amber-400">in the UAE</span>
            </h1>
            <p className="text-white/80 text-lg md:text-xl mb-8 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Buy, sell, and invest in certified gold with confidence, transparency, and security at Tora Bullion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Link to="/products">
                <Button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-6 text-lg rounded-full transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/30">
                  View Gold Prices
                </Button>
              </Link>
              <Link to="/contact">
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#2B3A5C] px-8 py-6 text-lg rounded-full transition-all duration-300">
                  Contact Us
                </Button>
              </Link>
            </div>

            {/* Trust Indicators */}
            <div className="mt-12 grid grid-cols-3 gap-6">
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-amber-400">15+</p>
                <p className="text-white/60 text-sm mt-1">Years Experience</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-amber-400">5000+</p>
                <p className="text-white/60 text-sm mt-1">Happy Clients</p>
              </div>
              <div className="text-center">
                <p className="text-3xl md:text-4xl font-bold text-amber-400">100%</p>
                <p className="text-white/60 text-sm mt-1">Pure Gold</p>
              </div>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative hidden lg:block">
            <div className="relative w-full aspect-square">
              {/* Glowing Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-500/30 to-transparent rounded-full blur-3xl" />
              
              {/* Gold Bars Image */}
              <img
                src="https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&h=600&fit=crop"
                alt="Gold Bullion"
                className="relative z-10 w-full h-full object-cover rounded-3xl shadow-2xl"
              />
              
              {/* Floating Elements */}
              <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl p-4 shadow-xl z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
                    <span className="text-white font-bold">Au</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Live Gold Price</p>
                    <p className="font-bold text-gray-900">$2,683.45</p>
                  </div>
                </div>
              </div>

              <div className="absolute -top-4 -right-4 bg-white rounded-2xl p-4 shadow-xl z-20">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gray-400 flex items-center justify-center">
                    <span className="text-white font-bold">Ag</span>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Live Silver Price</p>
                    <p className="font-bold text-gray-900">$31.25</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Wave Bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path
            d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z"
            fill="#f3f4f6"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
