import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { Button } from '../ui/button';

const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const handleAdd = () => {
    setQuantity(prev => prev + 1);
    if (onAddToCart) {
      onAddToCart(product, 1);
    }
  };

  const handleRemove = () => {
    if (quantity > 0) {
      setQuantity(prev => prev - 1);
    }
  };

  const formatPrice = (price) => {
    return price.toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  };

  return (
    <div
      className="premium-card rounded-2xl overflow-hidden gold-glow-hover transition-all duration-500 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gradient-to-br from-gray-900 to-black overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-all duration-700 ${isHovered ? 'scale-110 brightness-110' : 'scale-100'}`}
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        
        {/* Purity Badge */}
        <div className="absolute top-3 right-3 px-3 py-1 rounded-full gold-shimmer">
          <span className="text-black text-xs font-bold">{product.purity}</span>
        </div>

        {/* Hover overlay */}
        <div className={`absolute inset-0 bg-yellow-500/10 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`} />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Weight */}
        <p className="text-yellow-500/60 text-sm">{product.weight}</p>
        
        {/* Name */}
        <h3 className="font-semibold text-white mt-1 line-clamp-2 font-['Playfair_Display'] text-lg">{product.name}</h3>
        
        {/* Prices */}
        <div className="mt-4 flex items-end justify-between">
          <div>
            <p className="text-xl font-bold gold-text flex items-center gap-1">
              <span className="text-sm">B</span>
              {formatPrice(product.priceBHD)}
            </p>
            <p className="text-sm text-gray-500">$ {formatPrice(product.priceUSD)}</p>
          </div>
          
          {/* Add to Cart Button */}
          {quantity === 0 ? (
            <Button
              onClick={handleAdd}
              className="w-12 h-12 rounded-full gold-button p-0 flex items-center justify-center"
            >
              <Plus className="w-5 h-5" />
            </Button>
          ) : (
            <div className="flex items-center gap-2 gold-shimmer rounded-full px-2 py-1">
              <Button
                onClick={handleRemove}
                variant="ghost"
                size="icon"
                className="w-8 h-8 rounded-full text-black hover:bg-black/20"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-black font-bold min-w-[20px] text-center">{quantity}</span>
              <Button
                onClick={handleAdd}
                variant="ghost"
                size="icon"
                className="w-8 h-8 rounded-full text-black hover:bg-black/20"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
