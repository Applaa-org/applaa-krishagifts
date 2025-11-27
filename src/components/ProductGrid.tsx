import React from 'react';
import { ProductCard } from './ProductCard';
import { Product } from '@/lib/types';
import { useApp } from '@/pages/KrishaGiftApp'; // Assuming KrishaGiftApp provides context

interface ProductGridProps {
  products: Product[];
}

export const ProductGrid: React.FC<ProductGridProps> = ({ products }) => {
  const { addToCart } = useApp();

  if (products.length === 0) {
    return (
      <div className="text-center py-8 text-gray-600">
        No products found matching your criteria.
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 py-8">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} onAddToCart={addToCart} />
      ))}
    </div>
  );
};