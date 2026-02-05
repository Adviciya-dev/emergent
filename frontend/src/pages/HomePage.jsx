import React, { useState } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import ProductTypes from '../components/sections/ProductTypes';
import LivePrices from '../components/sections/LivePrices';
import Testimonials from '../components/sections/Testimonials';
import WhyInvest from '../components/sections/WhyInvest';
import CTA from '../components/sections/CTA';
import Chatbot from '../components/chat/Chatbot';

const HomePage = () => {
  const [cartItems, setCartItems] = useState([]);

  return (
    <div className="min-h-screen">
      <Header cartCount={cartItems.length} />
      <main>
        <Hero />
        <ProductTypes />
        <LivePrices />
        <Testimonials />
        <WhyInvest />
        <CTA />
      </main>
      <Footer />
      <Chatbot />
    </div>
  );
};

export default HomePage;
