import React from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart, ArrowLeft } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { productId } = useParams({ from: '/product/$productId' });
  const { products, addToCart } = useApp();

  const product = products.find((p) => p.id === productId);

  if (!product) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Product Not Found</h2>
        <p className="text-gray-600 mb-6">The product you are looking for does not exist.</p>
        <Link to="/" className="text-pink-600 hover:underline">
          Go back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="inline-flex items-center text-pink-600 hover:text-pink-700 mb-6">
        <ArrowLeft className="w-5 h-5 mr-2" />
        Back to Products
      </Link>

      <div className="bg-white rounded-xl shadow-lg overflow-hidden lg:flex lg:max-w-5xl lg:mx-auto">
        <div className="lg:w-1/2">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-96 object-cover lg:h-full"
          />
        </div>

        <div className="lg:w-1/2 p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-4xl font-bold text-pink-600 mb-6">
              ₹{product.price.toFixed(2)}
            </p>
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : ''}`} />
                ))}
              </div>
              <span className="ml-2 text-gray-600">({product.reviews} reviews)</span>
            </div>
            {product.isFeatured && (
              <Badge className="bg-pink-100 text-pink-800 mb-4">Featured</Badge>
            )}
            <p className="text-gray-700 text-lg mb-8">{product.description}</p>
          </div>

          <div className="space-y-4">
            <Button
              onClick={() => addToCart(product)}
              className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105 flex items-center justify-center"
            >
              <ShoppingCart className="w-6 h-6 mr-3" />
              Add to Cart
            </Button>
            <p className="text-center text-sm text-gray-500">
              Category: <span className="font-medium">{product.category}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;