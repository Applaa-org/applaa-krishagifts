import React, { useState } from 'react';
import { useParams, Link } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label'; // Added missing import for Label
import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { showSuccess, showError } from '@/utils/toast';

const ProductDetail: React.FC = () => {
  const { productId } = useParams({ from: '/product/$productId' });
  const { products, addToCart } = useApp();
  const product = products.find(p => p.id === productId);

  const [selectedImage, setSelectedImage] = useState<string | undefined>(product?.images[0]);
  const [quantity, setQuantity] = useState(1);

  React.useEffect(() => {
    if (product && product.images.length > 0) {
      setSelectedImage(product.images[0]);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="text-center py-12">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Product Not Found</h2>
        <p className="text-gray-600 mb-6">The gift you are looking for does not exist.</p>
        <Link to="/" className="text-pink-600 hover:underline">
          Go back to Home
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    if (quantity < 1) {
      showError("Quantity must be at least 1.");
      return;
    }
    addToCart(product, quantity);
    showSuccess(`${quantity} x ${product.name} added to cart!`);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12 max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
        {/* Left Column: Image Gallery */}
        <div className="lg:w-1/2 flex-shrink-0">
          <div className="mb-4 rounded-lg overflow-hidden shadow-md">
            <img
              src={selectedImage || product.images[0]}
              alt={product.name}
              className="w-full h-auto object-cover max-h-[400px]"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-2">
              {product.images.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt={`${product.name} thumbnail ${index + 1}`}
                  className={cn(
                    "w-20 h-20 object-cover rounded-md cursor-pointer border-2 transition-all duration-200",
                    selectedImage === img ? "border-pink-500 shadow-md" : "border-transparent hover:border-gray-300"
                  )}
                  onClick={() => setSelectedImage(img)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Product Details */}
        <div className="lg:w-1/2 flex flex-col justify-between">
          <div>
            <h1 className="text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
              {product.name}
            </h1>
            <p className="text-4xl font-bold text-pink-600 mb-6">
              ${product.price.toFixed(2)}
            </p>
            <div className="flex items-center mb-4">
              <div className="flex text-yellow-400 mr-2">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn(
                      "w-5 h-5",
                      i < Math.floor(product.rating) ? "fill-current" : "stroke-current"
                    )}
                  />
                ))}
              </div>
              <span className="text-gray-600 text-sm">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>
            <p className="text-gray-700 text-lg mb-8 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <Label htmlFor="quantity" className="text-lg font-medium text-gray-700">Quantity:</Label>
            <Input
              id="quantity"
              type="number"
              min="1"
              value={quantity}
              onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-24 text-center text-lg py-2"
            />
          </div>

          <Button
            onClick={handleAddToCart}
            className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          >
            Add to Cart
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;