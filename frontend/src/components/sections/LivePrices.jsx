import React, { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, RefreshCw } from 'lucide-react';
import { livePrices } from '../../data/mockData';

const LivePrices = () => {
  const [prices, setPrices] = useState(livePrices);
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const refresh = () => {
    setIsRefreshing(true);
    // Simulate price update with small random changes
    setTimeout(() => {
      setPrices(prev => ({
        gold: {
          ...prev.gold,
          ask: prev.gold.ask + (Math.random() - 0.5) * 5,
          bid: prev.gold.bid + (Math.random() - 0.5) * 5,
        },
        silver: {
          ...prev.silver,
          ask: prev.silver.ask + (Math.random() - 0.5) * 0.5,
          bid: prev.silver.bid + (Math.random() - 0.5) * 0.5,
        },
      }));
      setLastUpdate(new Date());
      setIsRefreshing(false);
    }, 500);
  };

  useEffect(() => {
    const interval = setInterval(refresh, 30000);
    return () => clearInterval(interval);
  }, []);

  const formatPrice = (price) => price.toFixed(2);

  return (
    <section className="py-16 bg-gradient-to-br from-[#2B3A5C] to-[#1e2a45]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">LIVE PRICES</h2>
          <div className="flex items-center justify-center gap-2 text-white/60 text-sm">
            <span>Last updated: {lastUpdate.toLocaleTimeString()}</span>
            <button
              onClick={refresh}
              className={`p-1 rounded-full hover:bg-white/10 transition-colors ${isRefreshing ? 'animate-spin' : ''}`}
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Gold Price Card */}
          <div className="bg-gradient-to-br from-amber-500/20 to-amber-600/10 backdrop-blur-sm rounded-2xl p-6 border border-amber-500/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">Au</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Gold</h3>
                  <p className="text-white/60 text-sm">XAU/USD</p>
                </div>
              </div>
              <div className={`flex items-center gap-1 ${prices.gold.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {prices.gold.change >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                <span className="font-semibold">{prices.gold.change >= 0 ? '+' : ''}{formatPrice(prices.gold.change)}</span>
                <span className="text-sm">({prices.gold.changePercent >= 0 ? '+' : ''}{prices.gold.changePercent.toFixed(2)}%)</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-white/60 text-sm mb-1">Ask</p>
                <p className="text-white font-bold text-2xl">${formatPrice(prices.gold.ask)}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-white/60 text-sm mb-1">Bid</p>
                <p className="text-white font-bold text-2xl">${formatPrice(prices.gold.bid)}</p>
              </div>
            </div>
          </div>

          {/* Silver Price Card */}
          <div className="bg-gradient-to-br from-gray-400/20 to-gray-500/10 backdrop-blur-sm rounded-2xl p-6 border border-gray-400/30">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gray-400 flex items-center justify-center">
                  <span className="text-white font-bold text-lg">Ag</span>
                </div>
                <div>
                  <h3 className="text-white font-bold text-xl">Silver</h3>
                  <p className="text-white/60 text-sm">XAG/USD</p>
                </div>
              </div>
              <div className={`flex items-center gap-1 ${prices.silver.change >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {prices.silver.change >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
                <span className="font-semibold">{prices.silver.change >= 0 ? '+' : ''}{formatPrice(prices.silver.change)}</span>
                <span className="text-sm">({prices.silver.changePercent >= 0 ? '+' : ''}{prices.silver.changePercent.toFixed(2)}%)</span>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-white/60 text-sm mb-1">Ask</p>
                <p className="text-white font-bold text-2xl">${formatPrice(prices.silver.ask)}</p>
              </div>
              <div className="bg-white/10 rounded-xl p-4">
                <p className="text-white/60 text-sm mb-1">Bid</p>
                <p className="text-white font-bold text-2xl">${formatPrice(prices.silver.bid)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LivePrices;
