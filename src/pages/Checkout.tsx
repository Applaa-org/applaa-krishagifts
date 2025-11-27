import React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { showSuccess, showError } from '@/utils/toast';

const Checkout: React.FC = () => {
  const { currentUser, cart } = useApp();
  const navigate = useNavigate();

  const [address, setAddress] = React.useState('');
  const [paymentMethod, setPaymentMethod] = React.useState('card');
  const [loading, setLoading] = React.useState(false);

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
    if (!address || !paymentMethod) {
      showError('Please fill in all address and payment details.');
      setLoading(false);
      return;
    }
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      showSuccess('Order placed successfully!');
      navigate({ to: '/' });
    } catch (error) {
      console.error('Order placement error:', error);
      showError('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!currentUser || cart.length === 0) {
    return null;
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        Checkout
      </h1>

      <form onSubmit={handlePlaceOrder} className="space-y-8">
        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-gray-800">Shipping Address</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="fullName">Full Name</Label>
              <Input id="fullName" type="text" placeholder="John Doe" required />
            </div>
            <div>
              <Label htmlFor="address">Address Line 1</Label>
              <Input id="address" type="text" placeholder="123 Main St" required value={address} onChange={(e) => setAddress(e.target.value)} />
            </div>
            <div>
              <Label htmlFor="city">City</Label>
              <Input id="city" type="text" placeholder="Anytown" required />
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="state">State/Province</Label>
                <Input id="state" type="text" placeholder="CA" required />
              </div>
              <div>
                <Label htmlFor="zip">Zip/Postal Code</Label>
                <Input id="zip" type="text" placeholder="90210" required />
              </div>
            </div>
            <div>
              <Label htmlFor="country">Country</Label>
              <Input id="country" type="text" placeholder="USA" required />
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-gray-800">Payment Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Payment Method</Label>
              <div className="flex space-x-4">
                <Button
                  type="button"
                  variant={paymentMethod === 'card' ? 'default' : 'outline'}
                  onClick={() => setPaymentMethod('card')}
                  className={paymentMethod === 'card' ? 'bg-pink-600' : ''}
                >
                  Credit/Debit Card
                </Button>
                <Button
                  type="button"
                  variant={paymentMethod === 'upi' ? 'default' : 'outline'}
                  onClick={() => setPaymentMethod('upi')}
                  className={paymentMethod === 'upi' ? 'bg-pink-600' : ''}
                >
                  UPI
                </Button>
              </div>
            </div>

            {paymentMethod === 'card' ? (
              <>
                <div>
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input id="cardNumber" type="text" placeholder="**** **** **** ****" required />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input id="expiry" type="text" placeholder="MM/YY" required />
                  </div>
                  <div>
                    <Label htmlFor="cvv">CVV</Label>
                    <Input id="cvv" type="text" placeholder="123" required />
                  </div>
                  <div className="md:col-span-1">
                    <Label htmlFor="cardName">Name on Card</Label>
                    <Input id="cardName" type="text" placeholder="John Doe" required />
                  </div>
                </div>
              </>
            ) : (
              <div>
                <Label htmlFor="upiId">UPI ID</Label>
                <Input id="upiId" type="text" placeholder="yourname@upi" required />
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-gray-800">Order Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 mb-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center text-gray-700">
                  <span>{item.name} (x{item.quantity})</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-between items-center font-bold text-xl text-gray-800 border-t pt-4">
              <span>Total ({totalItems} items):</span>
              <span className="text-pink-600">₹{totalPrice.toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        <Button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          disabled={loading || cart.length === 0}
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </Button>
      </form>
    </div>
  );
};

export default Checkout;