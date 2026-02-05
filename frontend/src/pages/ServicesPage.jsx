import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Button } from '../components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, TrendingDown, Scale, Coins, BarChart3, RefreshCcw } from 'lucide-react';

const ServicesPage = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <section className="bg-[#2B3A5C] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Our Services</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Comprehensive gold and silver bullion services for investors, collectors, and businesses.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Buy Gold & Silver */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <TrendingUp className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Buy Gold & Silver</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Purchase premium quality gold and silver bullion, bars, and coins from our certified collection.</p>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Gold bars (1gm - 1kg)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Gold coins (various weights)</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Silver bars and coins</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />PAMP certified products</li>
              </ul>
            </div>

            {/* Sell Your Bullion */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <TrendingDown className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Sell Your Bullion</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Get the best market price for your physical gold and silver bullion with transparent pricing.</p>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Competitive market rates</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Instant valuation</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Same-day payment</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />All purities accepted</li>
              </ul>
            </div>

            {/* Gold Testing */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <Scale className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Gold Testing</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Professional gold purity testing services using advanced equipment for accurate assessments.</p>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Advanced testing equipment</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Accurate purity reports</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Quick turnaround</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Certified results</li>
              </ul>
            </div>

            {/* Gold Exchange */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <RefreshCcw className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Gold Exchange</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Exchange your old gold for new products or cash with fair exchange rates.</p>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Fair exchange rates</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Old gold accepted</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Instant conversion</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />No hidden charges</li>
              </ul>
            </div>

            {/* Investment Advisory */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <BarChart3 className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Investment Advisory</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Get expert guidance on gold and silver investment strategies tailored to your goals.</p>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Portfolio diversification</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Market insights</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Investment planning</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Risk assessment</li>
              </ul>
            </div>

            {/* Corporate Services */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 group">
              <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-colors duration-300">
                <Coins className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">Corporate Services</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">Specialized services for jewelleries and businesses requiring bulk gold and silver supplies.</p>
              <ul className="space-y-2 text-gray-500 text-sm">
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Bulk orders</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Custom requirements</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />Regular supply</li>
                <li className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-amber-500" />B2B pricing</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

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
