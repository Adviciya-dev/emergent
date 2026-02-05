import React from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Chatbot from '../components/chat/Chatbot';
import { Shield, Award, Users, Globe, CheckCircle } from 'lucide-react';

const AboutPage = () => {
  const values = [
    {
      icon: Shield,
      title: 'Trust & Security',
      description: 'As certified and licensed gold bullion dealers in the UAE, we ensure secured transactions and authentic sourcing.',
    },
    {
      icon: Award,
      title: 'Quality Assurance',
      description: 'All our products meet international purity standards with proper certification and documentation.',
    },
    {
      icon: Users,
      title: 'Customer First',
      description: 'We prioritize customer satisfaction with personalized service and transparent procedures.',
    },
    {
      icon: Globe,
      title: 'Global Standards',
      description: 'Our products meet global refinery standards, ensuring international recognition and value.',
    },
  ];

  const milestones = [
    { year: '2008', title: 'Founded', description: 'Established in Dubai Gold Souk' },
    { year: '2012', title: 'Expansion', description: 'Extended product range to silver' },
    { year: '2018', title: '10 Years', description: 'Celebrated a decade of excellence' },
    { year: '2023', title: 'Digital', description: 'Launched online platform' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Hero Section */}
      <section className="bg-[#2B3A5C] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">About Tora Bullion</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Redefining Precious Metal Investment in the UAE
          </p>
        </div>
      </section>

      {/* About Content */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Dubai's Trusted Gold & Silver Bullion Dealer
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Tora Bullion is one of Dubai's most trusted gold and silver bullion dealers, providing high-quality products that meet global refinery standards to investors and jewelleries.
                </p>
                <p>
                  With real-time rating and transparent procedures, we are trying to bridge modern online investment with the traditional legacy of gold trading in Dubai's famous Gold Souk.
                </p>
                <p>
                  Our commitment to excellence, authenticity, and customer satisfaction has made us a preferred choice for both first-time buyers and seasoned investors in precious metals.
                </p>
              </div>
              
              {/* Key Points */}
              <div className="mt-8 space-y-3">
                {['Licensed UAE bullion dealer', 'International purity standards', 'Transparent pricing', 'Expert guidance'].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-amber-500" />
                    <span className="text-gray-700">{point}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1610375461246-83df859d849d?w=600&h=700&fit=crop"
                alt="Gold Bullion"
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-8 -left-8 bg-white rounded-2xl p-6 shadow-xl">
                <p className="text-4xl font-bold text-[#2B3A5C]">15+</p>
                <p className="text-gray-600">Years of Excellence</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">What Makes Us Stand Out</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Our commitment to quality, transparency, and customer satisfaction sets us apart.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6">
                <div className="w-16 h-16 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-8 h-8 text-amber-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
          </div>

          <div className="flex flex-wrap justify-center gap-8">
            {milestones.map((milestone, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg text-center w-64">
                <p className="text-3xl font-bold text-amber-500 mb-2">{milestone.year}</p>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{milestone.title}</h3>
                <p className="text-gray-600 text-sm">{milestone.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default AboutPage;
