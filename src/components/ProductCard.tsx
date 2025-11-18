import React from 'react';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Product } from '@/lib/types';
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product, quantity?: number) => void; // Updated to accept quantity
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden group flex flex-col">
      <Link to="/product/$productId" params={{ productId: product.id }}>
        <div className="relative w-full h-48 overflow-hidden">
          <img
            src={product.images[0]} // Use the first image from the array
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        </div>
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <Link to="/product/$productId" params={{ productId: product.id }}>
          <h3 className="font-bold text-xl text-gray-800 mb-2 group-hover:text-pink-600 transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2 flex-grow">{product.description}</p>
        <div className="flex items-center justify-between mb-4">
          <p className="text-pink-600 font-extrabold text-2xl">${product.price.toFixed(2)}</p>
          <div className="flex items-center text-yellow-400">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={cn(
                  "w-4 h-4",
                  i < Math.floor(product.rating) ? "fill-current" : "stroke-current"
                )}
              />
            ))}
            <span className="text-gray-500 text-xs ml-1">({product.reviews})</span>
          </div>
        </div>
        <Button
          onClick={() => onAddToCart(product, 1)} // Pass default quantity 1
          className="w-full bg-pink-600 hover:bg-pink-700 text-white py-2 rounded-full shadow-md transition-all duration-300 transform hover:scale-105"
        >
          Add to Cart
        </Button>
      </div>
    </div>
  );
};