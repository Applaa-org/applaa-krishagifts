import React from 'react';
import { HeroBanner } from '@/components/HeroBanner';
import { ProductGrid } from '@/components/ProductGrid';
import { useApp } from './KrishaGiftApp';

const Home: React.FC = () => {
  const { products, loading, error } = useApp(); // products here are already filtered by search

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  const featuredProducts = products.filter(p => p.isFeatured);

  return (
    <div className="space-y-12">
      <HeroBanner />
      <section className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
          Featured Gifts
        </h2>
        <ProductGrid products={featuredProducts} />
      </section>
      <section className="container mx-auto px-4">
        <h2 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
          All Gifts
        </h2>
        <ProductGrid products={products} /> {/* This will now show filtered products */}
      </section>
    </div>
  );
};

export default Home;