import React, { useState, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, TrendingDown, Scale, Coins, BarChart3, RefreshCcw, Sparkles } from 'lucide-react';
import { fetchMetalPrices } from '../services/priceService';

const ServicesPage = () => {
  const [prices, setPrices] = useState({ gold: null, silver: null });

  const loadPrices = useCallback(async () => {
    try {
      const data = await fetchMetalPrices();
      setPrices({ gold: data.gold, silver: data.silver });
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    }
  }, []);

  useEffect(() => {
    loadPrices();
  }, [loadPrices]);

  const services = [
    { icon: TrendingUp, title: 'Buy Gold & Silver', description: 'Purchase premium quality gold and silver bullion, bars, and coins from our certified collection.', features: ['Gold bars (1gm - 1kg)', 'Gold coins (various weights)', 'Silver bars and coins', 'PAMP certified products'] },
    { icon: TrendingDown, title: 'Sell Your Bullion', description: 'Get the best market price for your physical gold and silver bullion with transparent pricing.', features: ['Competitive market rates', 'Instant valuation', 'Same-day payment', 'All purities accepted'] },
    { icon: Scale, title: 'Gold Testing', description: 'Professional gold purity testing services using advanced equipment for accurate assessments.', features: ['Advanced testing equipment', 'Accurate purity reports', 'Quick turnaround', 'Certified results'] },
    { icon: RefreshCcw, title: 'Gold Exchange', description: 'Exchange your old gold for new products or cash with fair exchange rates.', features: ['Fair exchange rates', 'Old gold accepted', 'Instant conversion', 'No hidden charges'] },
    { icon: BarChart3, title: 'Investment Advisory', description: 'Get expert guidance on gold and silver investment strategies tailored to your goals.', features: ['Portfolio diversification', 'Market insights', 'Investment planning', 'Risk assessment'] },
    { icon: Coins, title: 'Corporate Services', description: 'Specialized services for jewelleries and businesses requiring bulk gold and silver supplies.', features: ['Bulk orders', 'Custom requirements', 'Regular supply', 'B2B pricing'] },
  ];

  return (
    <div className="min-h-screen bg-black">
      <Header />
      
      <section className="pt-32 pb-20 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-yellow-900/10 rounded-full blur-3xl" />
        </div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 mb-4">
            <Sparkles className="w-4 h-4 text-yellow-500" />
            <span className="text-yellow-500 text-sm">What We Offer</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 font-['Playfair_Display']">
            <span className="gold-text">Our Services</span>
          </h1>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto">
            Comprehensive gold and silver bullion services for investors, collectors, and businesses.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={index} className="premium-card rounded-2xl p-8 gold-glow-hover transition-all duration-500 group">
                <div className="w-16 h-16 rounded-2xl gold-shimmer flex items-center justify-center mb-6 group-hover:scale-110 transition-transform shadow-lg shadow-yellow-500/20">
                  <service.icon className="w-8 h-8 text-black" />
                </div>
                <h3 className="text-xl font-semibold text-white mb-3 font-['Playfair_Display'] group-hover:text-yellow-500 transition-colors">{service.title}</h3>
                <p className="text-gray-500 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="text-gray-400 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full gold-shimmer" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-900/20 via-black to-black" />
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 font-['Playfair_Display'] gold-text">
            Ready to Start Your Gold Investment Journey?
          </h2>
          <p className="text-gray-400 text-lg mb-8">
            Contact us today to learn more about our services and how we can help you achieve your investment goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <Button className="gold-button px-8 py-6 text-lg rounded-full group">
                Browse Products
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-2 border-yellow-500/50 text-yellow-500 hover:bg-yellow-500/10 px-8 py-6 text-lg rounded-full">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default ServicesPage;
