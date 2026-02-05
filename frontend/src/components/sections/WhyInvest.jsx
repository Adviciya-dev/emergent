import React from 'react';
import { Shield, Globe, TrendingUp, Clock } from 'lucide-react';
import { whyInvest } from '../../data/mockData';

const icons = [Shield, Globe, TrendingUp, Clock];

const WhyInvest = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Why Invest in Gold Bullion?</h2>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Are you looking for a solid and reliable investment opportunity in the UAE? Here is your sign to invest in gold and silver with Tora Bullion.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {whyInvest.map((item, index) => {
            const Icon = icons[index];
            return (
              <div
                key={item.id}
                className="group p-6 rounded-2xl bg-gray-50 hover:bg-[#2B3A5C] transition-all duration-500 cursor-pointer"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#2B3A5C] group-hover:bg-amber-500 flex items-center justify-center mb-6 transition-all duration-500">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 group-hover:text-white mb-3 transition-colors duration-500">
                  {item.title}
                </h3>
                <p className="text-gray-600 group-hover:text-white/80 leading-relaxed transition-colors duration-500">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyInvest;
