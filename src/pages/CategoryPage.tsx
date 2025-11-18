import React from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { ProductGrid } from '@/components/ProductGrid';
import { categories } from '@/data/products'; // Assuming categories are defined here
import { Button } from '@/components/ui/button'; // Added missing import

const CategoryPage: React.FC = () => {
  const { categoryId } = useParams({ from: '/category/$categoryId' });
  const { products, loading, error } = useApp();

  const currentCategory = categories.find(cat => cat.id === categoryId);

  if (!currentCategory) {
    return (
      <div className="text-center py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Category Not Found</h2>
        <p className="text-gray-600 mb-6">The category you are looking for does not exist.</p>
        <Link to="/" className="text-pink-600 hover:underline">
          Go back to Home
        </Link>
      </div>
    );
  }

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  const productsInCategory = products.filter(p => p.category.toLowerCase() === currentCategory.name.toLowerCase());

  return (
    <div className="space-y-12">
      <h1 className="text-5xl font-extrabold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        {currentCategory.name} Gifts
      </h1>
      <p className="text-center text-lg text-gray-700 mb-10 max-w-2xl mx-auto">
        {currentCategory.description}
      </p>

      {productsInCategory.length > 0 ? (
        <ProductGrid products={productsInCategory} />
      ) : (
        <div className="text-center py-12 bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">No products in this category yet!</h2>
          <p className="text-gray-600 mb-6">Check back soon for new additions.</p>
          <Link to="/">
            <Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 px-8 rounded-full shadow-md transition-all duration-300">
              Explore All Gifts
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default CategoryPage;