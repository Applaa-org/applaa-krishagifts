import React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { showSuccess, showError } from '@/utils/toast';
import { createOrder, Address } from '@/lib/backend';

const Checkout: React.FC = () => {
  const { currentUser, cart } = useApp();
  const navigate = useNavigate();

  const [selectedAddressId, setSelectedAddressId] = React.useState<string>('');
  const [paymentMethod, setPaymentMethod] = React.useState('card');
  const [loading, setLoading] = React.useState(false);
  const [addresses, setAddresses] = React.useState<Address[]>([]);
  const [isAddingAddress, setIsAddingAddress] = React.useState(false);
  const [addressForm, setAddressForm] = React.useState({
    type: 'Home' as 'Home' | 'Work' | 'Other',
    street: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    isDefault: false,
  });

  React.useEffect(() => {
    if (currentUser) {
      // Fetch addresses from backend, ensuring they conform to Address type
      const userAddresses: Address[] = [
        {
          id: 'addr-1',
          userId: currentUser.uid,
          type: 'Home', // Correctly typed as 'Home' | 'Work' | 'Other'
          street: '123 Main St',
          city: 'Anytown',
          state: 'CA',
          zip: '90210',
          phone: '123-456-7890',
          isDefault: true,
        },
      ];
      setAddresses(userAddresses);
      setSelectedAddressId(userAddresses.find(a => a.isDefault)?.id || '');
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

  const handleAddAddress = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    try {
      const newAddress = {
        ...addressForm,
        userId: currentUser.uid,
      };
      // In a real app, you'd call addAddress(newAddress) from backend
      const newAddrWithId = { ...newAddress, id: `addr_${Date.now()}` };
      setAddresses([...addresses, newAddrWithId]);
      setSelectedAddressId(newAddrWithId.id);
      setIsAddingAddress(false);
      setAddressForm({ type: 'Home', street: '', city: '', state: '', zip: '', phone: '', isDefault: false });
      showSuccess('Address added successfully!');
    } catch (err: any) {
      showError(err.message);
    }
  };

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

      const newOrder = await createOrder({
        userId: currentUser!.uid,
        items: orderItems,
        totalAmount: totalPrice,
        status: 'Processing',
        shippingAddress,
        paymentMethod: paymentMethod as 'card' | 'upi',
      });

      showSuccess('Order placed successfully!');

      // Send order details via WhatsApp
      const orderDetails = `
Order ID: ${newOrder.id}
Date: ${new Date(newOrder.createdAt).toLocaleDateString()}
Items: ${orderItems.map(i => `${i.name} (x${i.quantity})`).join(', ')}
Total: ₹${totalPrice.toFixed(2)}
Shipping Address: ${shippingAddress.street}, ${shippingAddress.city}, ${shippingAddress.state} ${shippingAddress.zip}
Phone: ${shippingAddress.phone}
Payment Method: ${paymentMethod}
      `.trim();

      const whatsappUrl = `https://wa.me/9169888306?text=${encodeURIComponent(orderDetails)}`;
      window.open(whatsappUrl, '_blank');

      // Clear cart and navigate to profile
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
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        Checkout
      </h1>

      <form onSubmit={handlePlaceOrder} className="space-y-8">
        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-gray-800 flex justify-between items-center">
              Shipping Address
              <Dialog open={isAddingAddress} onOpenChange={setIsAddingAddress}>
                <DialogTrigger asChild>
                  <Button type="button" variant="outline">
                    Add New Address
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New Address</DialogTitle>
                  </DialogHeader>
                  <form onSubmit={handleAddAddress} className="space-y-4">
                    <div>
                      <Label htmlFor="type">Type</Label>
                      <Input
                        id="type"
                        value={addressForm.type}
                        onChange={(e) => setAddressForm({ ...addressForm, type: e.target.value as 'Home' | 'Work' | 'Other' })}
                      />
                    </div>
                    <div>
                      <Label htmlFor="street">Street</Label>
                      <Input
                        id="street"
                        value={addressForm.street}
                        onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })}
                        required
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="city">City</Label>
                        <Input
                          id="city"
                          value={addressForm.city}
                          onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })}
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="zip">Zip</Label>
                        <Input
                          id="zip"
                          value={addressForm.zip}
                          onChange={(e) => setAddressForm({ ...addressForm, zip: e.target.value })}
                          required
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="phone">Phone</Label>
                      <Input
                        id="phone"
                        value={addressForm.phone}
                        onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })}
                        required
                      />
                    </div>
                    <div className="flex items-center space-x-2">
                      <input
                        type="checkbox"
                        id="isDefault"
                        checked={addressForm.isDefault}
                        onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })}
                      />
                      <Label htmlFor="isDefault">Set as Default</Label>
                    </div>
                    <Button type="submit" className="w-full">
                      Add Address
                    </Button>
                  </form>
                </DialogContent>
              </Dialog>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Select value={selectedAddressId} onValueChange={setSelectedAddressId}>
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select a shipping address" />
              </SelectTrigger>
              <SelectContent>
                {addresses.map((addr) => (
                  <SelectItem key={addr.id} value={addr.id}>
                    {addr.type}: {addr.street}, {addr.city}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-gray-800">
              Payment Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="card" id="card" />
                <Label htmlFor="card">Credit/Debit Card</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="upi" id="upi" />
                <Label htmlFor="upi">UPI</Label>
              </div>
            </RadioGroup>

            {paymentMethod === 'card' && (
              <div className="space-y-4">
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
                  <div>
                    <Label htmlFor="cardName">Name on Card</Label>
                    <Input id="cardName" type="text" placeholder="John Doe" required />
                  </div>
                </div>
              </div>
            )}

            {paymentMethod === 'upi' && (
              <div className="space-y-4">
                <div>
                  <Label>UPI ID</Label>
                  <Input value="9169888306@ybl" readOnly className="bg-gray-100" />
                </div>
                <p className="text-sm text-gray-600">
                  Please send the payment to the above UPI ID. You will be redirected to your UPI app to complete the transaction.
                </p>
                <Button
                  type="button"
                  className="w-full"
                  onClick={() => {
                    const upiUrl = `upi://pay?pa=9169888306@ybl&pn=KrishaGift&am=${totalPrice}&cu=INR`;
                    window.location.href = upiUrl;
                  }}
                >
                  Pay via UPI App
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="bg-white rounded-xl shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-semibold text-gray-800">
              Order Summary
            </CardTitle>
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
          className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 rounded-full shadow-lg"
          disabled={loading}
        >
          {loading ? 'Placing Order...' : 'Place Order'}
        </Button>
      </form>
    </div>
  );
};

export default Checkout;