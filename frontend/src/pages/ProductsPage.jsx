import React, { useState, useMemo, useEffect, useCallback } from 'react';
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProductCard from '../components/products/ProductCard';
import CategoryTabs from '../components/products/CategoryTabs';
import Chatbot from '../components/chat/Chatbot';
import { goldCategories, silverCategories, goldProducts, silverProducts } from '../data/mockData';
import { fetchMetalPrices, calculateProductPrices } from '../services/priceService';
import { Tabs, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Gem } from 'lucide-react';

const ProductsPage = () => {
  const [activeTab, setActiveTab] = useState('gold');
  const [activeCategory, setActiveCategory] = useState('all');
  const [cart, setCart] = useState([]);
  const [prices, setPrices] = useState({ gold: null, silver: null });
  const [isLoading, setIsLoading] = useState(true);

  const loadPrices = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchMetalPrices();
      setPrices({ gold: data.gold, silver: data.silver });
    } catch (error) {
      console.error('Failed to fetch prices:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPrices();
    const interval = setInterval(loadPrices, 60000);
    return () => clearInterval(interval);
  }, [loadPrices]);

  const categories = activeTab === 'gold' ? goldCategories : silverCategories;
  const baseProducts = activeTab === 'gold' ? goldProducts : silverProducts;

  // Calculate dynamic prices based on live rates
  const products = useMemo(() => {
    if (!prices.gold || !prices.silver) return baseProducts;
    return baseProducts.map(product => 
      calculateProductPrices(product, prices.gold, prices.silver)
    );
  }, [baseProducts, prices]);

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
    <div className="min-h-screen bg-black">
      <Header cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} />
      
      {/* Hero Section with Tabs */}
      <section className="bg-black pt-32 pb-8 relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-yellow-900/20 rounded-full blur-3xl" />
        </div>

        <div className="max-w-7xl mx-auto px-4 relative z-10">
          {/* Logo */}
          <div className="flex flex-col items-center mb-8">
            <svg className="w-16 h-16 text-yellow-500" viewBox="0 0 100 80" fill="currentColor">
              <path d="M50 0C45 0 40 5 35 10C30 15 25 20 20 25C15 30 10 35 5 40C0 45 0 50 5 55C10 60 20 60 30 55C35 52 40 48 45 45C50 42 55 40 60 40C65 40 70 42 75 45C80 48 85 52 90 55C95 58 100 55 100 50C100 45 95 40 90 35C85 30 80 25 75 20C70 15 65 10 60 5C55 0 50 0 50 0Z" />
              <circle cx="35" cy="30" r="8" />
              <circle cx="65" cy="30" r="8" />
            </svg>
            <span className="gold-text text-2xl tracking-[0.3em] font-['Playfair_Display'] mt-2">TORA</span>
          </div>

          {/* Metal Tabs */}
          <div className="flex justify-center">
            <Tabs value={activeTab} onValueChange={handleTabChange} className="w-auto">
              <TabsList className="bg-transparent border-b-2 border-yellow-500/20 rounded-none h-auto p-0 gap-8">
                <TabsTrigger
                  value="gold"
                  className="bg-transparent text-gray-500 data-[state=active]:text-yellow-500 data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-yellow-500 rounded-none px-6 py-3 text-lg font-medium tracking-wider transition-all font-['Playfair_Display']"
                >
                  Gold
                </TabsTrigger>
                <TabsTrigger
                  value="silver"
                  className="bg-transparent text-gray-500 data-[state=active]:text-gray-300 data-[state=active]:bg-transparent data-[state=active]:shadow-none border-b-2 border-transparent data-[state=active]:border-gray-400 rounded-none px-6 py-3 text-lg font-medium tracking-wider transition-all font-['Playfair_Display']"
                >
                  Silver
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Live price indicator */}
          {prices.gold && (
            <div className="flex justify-center mt-6">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30">
                <Gem className="w-4 h-4 text-yellow-500" />
                <span className="text-yellow-500 text-sm">Live Gold: ${prices.gold?.toFixed(2)}/oz</span>
                <span className="text-gray-500 text-sm">|</span>
                <span className="text-gray-400 text-sm">Silver: ${prices.silver?.toFixed(2)}/oz</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Category Pills */}
      <section className="bg-black py-6">
        <div className="max-w-7xl mx-auto">
          <CategoryTabs
            categories={[{ id: 'all', name: 'ALL' }, ...categories]}
            activeCategory={activeCategory}
            onCategoryChange={setActiveCategory}
          />
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-black py-8 pb-20">
        <div className="max-w-7xl mx-auto px-4">
          {isLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[1,2,3,4].map(i => (
                <div key={i} className="premium-card rounded-2xl p-4 animate-pulse">
                  <div className="aspect-square bg-gray-800 rounded-xl mb-4" />
                  <div className="h-4 bg-gray-800 rounded w-1/4 mb-2" />
                  <div className="h-6 bg-gray-800 rounded w-3/4 mb-4" />
                  <div className="h-8 bg-gray-800 rounded w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          )}

          {filteredProducts.length === 0 && !isLoading && (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">No products found in this category.</p>
            </div>
          )}
        </div>
      </section>

      <Footer />
      <Chatbot goldPrice={prices.gold} silverPrice={prices.silver} />
    </div>
  );
};

export default ProductsPage;
