import React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { showSuccess, showError } from '@/utils/toast';
import { createOrder, Address } from '@/lib/backend';

const Checkout: React.FC = () => {
  const { currentUser, cart, products } = useApp();
  const navigate = useNavigate();

  const [selectedAddressId, setSelectedAddressId] = React.useState<string>('');
  const [paymentMethod, setPaymentMethod] = React.useState('card');
  const [loading, setLoading] = React.useState(false);
  const [addresses, setAddresses] = React.useState<Address[]>([]);

  React.useEffect(() => {
    if (currentUser) {
      // In a real app, you'd fetch addresses from the backend
      // For now, we'll use a mock address or the one from the profile
      const mockAddresses: Address[] = [
        {
          id: 'addr-1',
          userId: currentUser.uid,
          type: 'Home',
          street: '123 Main St',
          city: 'Anytown',
          state: 'CA',
          zip: '90210',
          phone: '123-456-7890',
          isDefault: true,
        },
      ];
      setAddresses(mockAddresses);
      setSelectedAddressId(mockAddresses.find(a => a.isDefault)?.id || '');
    }
  }, [currentUser]);

  React.useEffect(() => {
    if (!currentUser) {
      showError('Please log in to proceed to checkout.');
      navigate({ to: '/login' });
    } else if (cart.length === 0) {
      showError('Your cart is empty. Please add items before checking out.');
      navigate({ to: '/cart' });
    }
  }, [currentUser, cart, navigate]);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    if (!selectedAddressId || !paymentMethod) {
      showError('Please select an address and payment method.');
      setLoading(false);
      return;
    }
    try {
      const shippingAddress = addresses.find(a => a.id === selectedAddressId);
      if (!shippingAddress) throw new Error('Selected address not found.');

      const orderItems = cart.map(item => ({
        productId: item.id,
        name: item.name,
        quantity: item.quantity,
        price: item.price,
      }));

      await createOrder({
        userId: currentUser!.uid,
        items: orderItems,
        totalAmount: totalPrice,
        status: 'Processing',
        shippingAddress,
        paymentMethod: paymentMethod as 'card' | 'upi',
      });

      showSuccess('Order placed successfully!');
      // Clear cart and navigate to profile or home
      // In a real app, you'd dispatch an action to clear the cart
      navigate({ to: '/profile' });
    } catch (error: any) {
      console.error('Order placement error:', error);
      showError(error.message || 'Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser || cart.length === 0) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">Checkout</h1>
      <form onSubmit={handlePlaceOrder} className="space-y-8">
        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader><CardTitle className="text-2xl font-semibold text-gray-800">Shipping Address</CardTitle></CardHeader>
          <CardContent>
            <Select value={selectedAddressId} onValueChange={setSelectedAddressId}>
              <SelectTrigger className="w-full"><SelectValue placeholder="Select a shipping address" /></SelectTrigger>
              <SelectContent>{addresses.map((addr) => (<SelectItem key={addr.id} value={addr.id}>{addr.type}: {addr.street}, {addr.city}</SelectItem>))}</SelectContent>
            </Select>
          </CardContent>
        </Card>
        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader><CardTitle className="text-2xl font-semibold text-gray-800">Payment Information</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2"><RadioGroupItem value="card" id="card" /><Label htmlFor="card">Credit/Debit Card</Label></div>
              <div className="flex items-center space-x-2"><RadioGroupItem value="upi" id="upi" /><Label htmlFor="upi">UPI</Label></div>
            </RadioGroup>
            {paymentMethod === 'card' && <p className="text-sm text-gray-600">Card details are handled securely by our payment partner.</p>}
            {paymentMethod === 'upi' && <p className="text-sm text-gray-600">You will be redirected to your UPI app to complete the payment.</p>}
          </CardContent>
        </Card>
        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader><CardTitle className="text-2xl font-semibold text-gray-800">Order Summary</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">{cart.map((item) => (<div key={item.id} className="flex justify-between items-center text-gray-700"><span>{item.name} (x{item.quantity})</span><span>₹{(item.price * item.quantity).toFixed(2)}</span></div>))}</div>
            <div className="flex justify-between items-center font-bold text-xl text-gray-800 border-t pt-4"><span>Total ({totalItems} items):</span><span className="text-pink-600">₹{totalPrice.toFixed(2)}</span></div>
          </CardContent>
        </Card>
        <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 rounded-full shadow-lg" disabled={loading}>{loading ? 'Placing Order...' : 'Place Order'}</Button>
      </form>
    </div>
  );
};

export default Checkout;