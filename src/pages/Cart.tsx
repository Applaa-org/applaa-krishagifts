import React from 'react';
import { Link } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity } = useApp();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleQuantityChange = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      showSuccess("Item quantity updated to 0, removed from cart.");
    } else {
      updateCartQuantity(productId, quantity);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-6">Looks like you haven't added any gifts yet.</p>
        <Link to="/">
          <Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 px-8 rounded-full shadow-md transition-all duration-300">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        Your Shopping Cart
      </h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b border-gray-200 pb-4 last:border-b-0 last:pb-0"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-md shadow-sm"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                <p className="text-pink-600 font-medium">${item.price<applaa-write path="src/pages/Cart.tsx" description="Creating the Cart page component." applaa-continue>
import React from 'react';
import { Link } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Trash2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Cart: React.FC = () => {
  const { cart, removeFromCart, updateCartQuantity } = useApp();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleQuantityChange = (productId: string, quantity: number) => {
    if (quantity < 1) {
      removeFromCart(productId);
      showSuccess("Item quantity updated to 0, removed from cart.");
    } else {
      updateCartQuantity(productId, quantity);
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-6">Looks like you haven't added any gifts yet.</p>
        <Link to="/">
          <Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 px-8 rounded-full shadow-md transition-all duration-300">
            Start Shopping
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        Your Shopping Cart
      </h1>

      <div className="space-y-6">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between border-b border-gray-200 pb-4 last:border-b-0 last:pb-0"
          >
            <div className="flex items-center gap-4">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-md shadow-sm"
              />
              <div>
                <h3 className="font-semibold text-lg text-gray-800">{item.name}</h3>
                <p className="text-pink-600 font-medium">${item.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Input
                type="number"
                min="1"
                value={item.quantity}
                onChange={(e) => handleQuantityChange(item.id, parseInt(e.target.value))}
                className="w-20 text-center"
              />
              <p className="font-semibold text-gray-800 w-20 text-right">
                ${(item.price * item.quantity).toFixed(2)}
              </p>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 className="w-5 h-5" />
                <span className="sr-only">Remove item</span>
              </Button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 pt-6 border-t border-gray-200 flex justify-between items-center">
        <div className="text-lg font-semibold text-gray-800">
          Total ({totalItems} items):
        </div>
        <div className="text-3xl font-bold text-pink-600">
          ${totalPrice.toFixed(2)}
        </div>
      </div>

      <div className="mt-8 text-right">
        <Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 px-10 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105">
          Proceed to Checkout
        </Button>
      </div>
    </div>
  );
};

export default Cart;