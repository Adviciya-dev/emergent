import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '../ui/button';

const productTypes = [
  {
    id: 1,
    name: 'Gold Bars',
    description: 'An ideal choice for protecting your wealth and attaining exclusive gold investment objectives.',
    image: 'https://images.unsplash.com/photo-1610375461246-83df859d849d?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Gold Coins',
    description: 'A perfect option for precious metal collectors and smaller budgeted investment opportunities.',
    image: 'https://images.unsplash.com/photo-1624365169106-1f1f4cd65c91?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Silver Bars',
    description: 'Silver Bars are another investment and gifting option for beginners in precious metal ownership.',
    image: 'https://images.unsplash.com/photo-1707783764111-502472d31ace?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Silver Coins',
    description: 'As buying and selling silver coins is comparatively easy, it is a versatile choice for collectors.',
    image: 'https://images.unsplash.com/photo-1623743558917-37d9ab9e3b34?w=400&h=300&fit=crop',
  },
];

const ProductTypes = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">For All Your Gold & Silver Investment</h2>
          <p className="text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We will transform the dynamics of gold and silver bullion investment experience in Dubai. With Tora, you will receive a transparent and straightforward way to buy, sell, and invest in these precious metals.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {productTypes.map((product) => (
            <div
              key={product.id}
              className="group bg-gray-50 rounded-2xl overflow-hidden hover:shadow-xl transition-all duration-500"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 group-hover:text-amber-600 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {product.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Link to="/products">
            <Button className="bg-[#2B3A5C] hover:bg-[#1e2a45] text-white px-8 py-6 text-lg rounded-full transition-all duration-300">
              Learn More
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ProductTypes;
