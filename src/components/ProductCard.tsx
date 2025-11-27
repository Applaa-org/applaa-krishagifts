import React from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Product } from '@/lib/types';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group">
      <Link to="/product/$productId" params={{ productId: product.id }}>
        <div className="relative h-64 overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          />
          {product.isFeatured && (
            <span className="absolute top-2 left-2 bg-pink-600 text-white text-xs font-bold px-2 py-1 rounded-full">
              Featured
            </span>
          )}
        </div>
      </Link>
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-800 mb-2 truncate">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
        <div className="flex items-center justify-between mb-4">
          <p className="text-pink-600 font-extrabold text-2xl">₹{product.price.toFixed(2)}</p>
          <div className="flex items-center text-sm text-gray-500">
            <span className="mr-1">⭐</span>
            <span>{product.rating}</span>
            <span className="ml-1">({product.reviews})</span>
          </div>
        </div>
        <Button
          onClick={() => onAddToCart(product)}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white font-semibold py-2 rounded-lg transition-colors duration-200"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};