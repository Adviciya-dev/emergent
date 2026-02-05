import React, { useState } from 'react';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';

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
    <Card
      className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square bg-gray-50 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-500 ${isHovered ? 'scale-110' : 'scale-100'}`}
        />
        {/* Purity Badge */}
        <div className="absolute top-3 right-3 bg-[#2B3A5C] text-white text-xs px-2 py-1 rounded-full">
          {product.purity}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Weight */}
        <p className="text-gray-400 text-sm">{product.weight}</p>
        
        {/* Name */}
        <h3 className="font-semibold text-gray-800 mt-1 line-clamp-2">{product.name}</h3>
        
        {/* Prices */}
        <div className="mt-3 flex items-end justify-between">
          <div>
            <p className="text-lg font-bold text-gray-900 flex items-center gap-1">
              <span className="text-sm">B</span>
              {formatPrice(product.priceBHD)}
            </p>
            <p className="text-sm text-gray-500">$ {formatPrice(product.priceUSD)}</p>
          </div>
          
          {/* Add to Cart Button */}
          {quantity === 0 ? (
            <Button
              onClick={handleAdd}
              variant="outline"
              size="icon"
              className="w-10 h-10 rounded-full border-gray-300 hover:bg-[#2B3A5C] hover:text-white hover:border-[#2B3A5C] transition-all duration-200"
            >
              <Plus className="w-5 h-5" />
            </Button>
          ) : (
            <div className="flex items-center gap-2 bg-[#2B3A5C] rounded-full px-1 py-1">
              <Button
                onClick={handleRemove}
                variant="ghost"
                size="icon"
                className="w-8 h-8 rounded-full text-white hover:bg-white/20"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <span className="text-white font-semibold min-w-[20px] text-center">{quantity}</span>
              <Button
                onClick={handleAdd}
                variant="ghost"
                size="icon"
                className="w-8 h-8 rounded-full text-white hover:bg-white/20"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
};

export default ProductCard;
