import React, { useState, useMemo } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/products/ProductCard';
import CategoryTabs from '../components/products/CategoryTabs';
import Chatbot from '../components/chat/Chatbot';
import { goldCategories, silverCategories, goldProducts, silverProducts } from '../data/mockData';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';

const ProductsPage = () => {
  const [activeTab, setActiveTab] = useState('gold');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);

  const categories = activeTab === 'gold' ? goldCategories : silverCategories;
  const products = activeTab === 'gold' ? goldProducts : silverProducts;

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'all') return products;
    return products.filter(product => product.category === activeCategory);
  }, [activeCategory, products]);

  const handleAddToCart = (product, quantity) => {
    setCart(prev => {
      const existingIndex = prev.findIndex(item => item.id === product.id);
      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const handleTabChange = (value) => {
    setActiveTab(value);
    setActiveCategory('all');
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
      
      {/* Hero Section with Tabs */}
      <section className="bg-[#2B3A5C] pt-32 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <svg className="w-16 h-16 text-white" viewBox="0 0 100 80" fill="currentColor">
              <path d="M50 0C45 0 40 5 35 10C30 15 25 20 20 25C15 30 10 35 5 40C0 45 0 50 5 55C10 60 20 60 30 55C35 52 40 48 45 45C50 42 55 40 60 40C65 40 70 42 75 45C80 48 85 52 90 55C95 58 100 55 100 50C100 45 95 40 90 35C85 30 80 25 75 20C70 15 65 10 60 5C55 0 50 0 50 0Z" />
              <circle cx="35" cy="30" r="8" />
              <circle cx="65" cy="30" r="8" />
            </svg>
            <span className="text-white text-2xl tracking-[0.3em] font-light mt-2">TORA</span>
          </div>

          {/* Metal Tabs */}
          <div className="flex justify-center">
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-auto">
              <TabsList className="bg-transparent border-b-2 border-white/20 rounded-none h-auto p-0 gap-8">
                <TabsTrigger
                  value="gold"
                  className="bg-transparent text-white/60 data-[state=active]:text-white data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-white rounded-none px-6 py-3 text-lg font-medium tracking-wider transition-all"
                >
                  Gold
                </TabsTrigger>
                <TabsTrigger
                  value="silver"
                  className="bg-transparent text-white/60 data-[state=active]:text-white data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-white rounded-none px-6 py-3 text-lg font-medium tracking-wider transition-all"
                >
                  Silver
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </div>

        {/* Curved Bottom */}
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full mt-8">
          <path
            d="M0 60L1440 60L1440 0C1440 0 1200 40 720 40C240 40 0 0 0 0L0 60Z"
            fill="#f3f4f6"
          />
        </svg>
      </section>

      {/* Category Pills */}
      <section className="bg-gray-100 py-6">
        <div className="max-w-7xl mx-auto">
          <CategoryTabs
            categories={[{ id: 'all', name: 'ALL' }, ...categories]}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-gray-100 py-8 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <Chatbot />
    </div>
  );
};

export default ProductsPage;
