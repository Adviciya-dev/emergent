import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, TrendingDown, Scale, Coins, BarChart3, RefreshCcw } from 'lucide-react';

const ServicesPage = () => {
  const services = [
    {
      icon: TrendingUp,
      title: 'Buy Gold & Silver',
      description: 'Purchase premium quality gold and silver bullion, bars, and coins from our certified collection. All products meet international purity standards.',
      features: ['Gold bars (1gm - 1kg)', 'Gold coins (various weights)', 'Silver bars and coins', 'PAMP certified products'],
    },
    {
      icon: TrendingDown,
      title: 'Sell Your Bullion',
      description: 'Get the best market price for your physical gold and silver bullion. We offer transparent pricing and immediate payment.',
      features: ['Competitive market rates', 'Instant valuation', 'Same-day payment', 'All purities accepted'],
    },
    {
      icon: Scale,
      title: 'Gold Testing',
      description: 'Professional gold purity testing services using advanced equipment. Get accurate assessments for your precious metals.',
      features: ['Advanced testing equipment', 'Accurate purity reports', 'Quick turnaround', 'Certified results'],
    },
    {
      icon: RefreshCcw,
      title: 'Gold Exchange',
      description: 'Exchange your old gold for new products or cash. We offer fair exchange rates and a hassle-free process.',
      features: ['Fair exchange rates', 'Old gold accepted', 'Instant conversion', 'No hidden charges'],
    },
    {
      icon: BarChart3,
      title: 'Investment Advisory',
      description: 'Get expert guidance on gold and silver investment strategies tailored to your financial goals.',
      features: ['Portfolio diversification', 'Market insights', 'Investment planning', 'Risk assessment'],
    },
    {
      icon: Coins,
      title: 'Corporate Services',
      description: 'Specialized services for jewelleries and businesses requiring bulk gold and silver supplies.',
      features: ['Bulk orders', 'Custom requirements', 'Regular supply', 'B2B pricing'],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-[#2B3A5C] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Comprehensive gold and silver bullion services for investors, collectors, and businesses.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                  <service.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="text-gray-500 text-sm flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-[#2B3A5C] to-[#1e2a45]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Ready to Start Your Gold Investment Journey?
          </h2>
          <p className="text-white/80 text-lg mb-8">
            Contact us today to learn more about our services and how we can help you achieve your investment goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/products">
              <Button className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-6 text-lg rounded-full">
                Browse Products
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-[#2B3A5C] px-8 py-6 text-lg rounded-full">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default ServicesPage;
