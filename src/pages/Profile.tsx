import React, { useState, useRef } from 'react';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Upload, User, MapPin, Package, Settings, LogOut, Trash2 } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { Link, useNavigate } from '@tanstack/react-router';

// Mock data for demonstration
const mockOrders = [
  { id: 'ORD-001', date: '2024-01-15', status: 'Delivered', total: 1299.98, items: ['Elegant Rose Bouquet', 'Decadent Chocolate Truffle Cake'] },
  { id: 'ORD-002', date: '2024-02-20', status: 'Shipped', total: 75.00, items: ['Spa Day Relaxation Hamper'] },
  { id: 'ORD-003', date: '2024-03-10', status: 'Processing', total: 55.00, items: ['Premium Orchid Plant'] },
];

const mockAddresses = [
  { id: 'addr-1', type: 'Home', street: '123 Main St', city: 'Anytown', state: 'CA', zip: '90210', isDefault: true },
  { id: 'addr-2', type: 'Work', street: '456 Office Blvd', city: 'Workville', state: 'NY', zip: '10001', isDefault: false },
];

const Profile: React.FC = () => {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: currentUser?.email || '',
    phone: '',
    bio: '',
  });

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result as string);
        showSuccess('Profile photo updated!');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    // Here you would typically save the data to your backend/localStorage
    showSuccess('Profile updated successfully!');
    setIsEditing(false);
  };

  const handleDeleteAddress = (addressId: string) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      showSuccess('Address deleted successfully!');
      // Logic to delete address
    }
  };

  const handleCancelOrder = (orderId: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      showSuccess(`Order ${orderId} cancelled.`);
      // Logic to cancel order
    }
  };

  if (!currentUser) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h2>
        <p className="text-gray-600 mb-6">Please log in to view your profile.</p>
        <Link to="/login">
          <Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 px-8 rounded-full shadow-md transition-all duration-300">
            Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        My Profile
      </h1>

      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="orders">Orders</TabsTrigger>
          <TabsTrigger value="addresses">Addresses</TabsTrigger>
          <TabsTrigger value="settings">Settings</TabsTrigger>
        </TabsList>

        {/* Overview Tab */}
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Profile Information</span>
                <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
                  {isEditing ? 'Cancel' : 'Edit'}
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="w-24 h-24">
                  <AvatarImage src={userPhoto || undefined} alt="Profile" />
                  <AvatarFallback className="text-2xl">
                    {currentUser.email ? currentUser.email[0].toUpperCase() : 'U'}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handlePhotoUpload}
                    className="hidden"
                    accept="image/*"
                  />
                  <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    Change Photo
                  </Button>
                </div>
              </div>

              {isEditing ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input id="fullName" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={formData.email} disabled />
                  </div>
                  <div>
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} />
                  </div>
                  <div>
                    <Label htmlFor="bio">Bio</Label>
                    <Textarea id="bio" value={formData.bio} onChange={(e) => setFormData({ ...formData, bio: e.target.value })} />
                  </div>
                  <Button onClick={handleSaveProfile} className="md:col-span-2">Save Changes</Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <p><strong>Email:</strong> {currentUser.email}</p>
                  <p><strong>Member Since:</strong> {currentUser.createdAt ? new Date(currentUser.createdAt).toLocaleDateString() : 'N/A'}</p>
                  <p><strong>Phone:</strong> {formData.phone || 'Not provided'}</p>
                  <p><strong>Bio:</strong> {formData.bio || 'No bio added.'}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        {/* Orders Tab */}
        <TabsContent value="orders" className="space-y-4">
          <h2 className="text-2xl font-semibold">Your Orders</h2>
          {mockOrders.length === 0 ? (
            <p>You have no past orders.</p>
          ) : (
            <div className="space-y-4">
              {mockOrders.map((order) => (
                <Card key={order.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h3 className="font-semibold text-lg">Order {order.id}</h3>
                        <p className="text-gray-600">Placed on {new Date(order.date).toLocaleDateString()}</p>
                      </div>
                      <Badge variant={order.status === 'Delivered' ? 'default' : order.status === 'Shipped' ? 'secondary' : 'outline'}>
                        {order.status}
                      </Badge>
                    </div>
                    <p className="text-gray-700 mb-2">Items: {order.items.join(', ')}</p>
                    <p className="font-semibold text-lg">Total: ₹{order.total.toFixed(2)}</p>
                    {order.status !== 'Delivered' && (
                      <Button variant="destructive" size="sm" className="mt-4" onClick={() => handleCancelOrder(order.id)}>
                        Cancel Order
                      </Button>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Addresses Tab */}
        <TabsContent value="addresses" className="space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-semibold">Your Addresses</h2>
            <Button>Add New Address</Button>
          </div>
          {mockAddresses.length === 0 ? (
            <p>You have no saved addresses.</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {mockAddresses.map((address) => (
                <Card key={address.id}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="font-semibold flex items-center">
                          <MapPin className="w-4 h-4 mr-2" />
                          {address.type}
                          {address.isDefault && <Badge variant="secondary" className="ml-2">Default</Badge>}
                        </h3>
                        <p className="text-gray-700 mt-2">
                          {address.street}<br />
                          {address.city}, {address.state} {address.zip}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteAddress(address.id)}>
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>

        {/* Settings Tab */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start">
                <Settings className="w-4 h-4 mr-2" />
                Change Password
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <User className="w-4 h-4 mr-2" />
                Privacy Settings
              </Button>
              <Button variant="destructive" className="w-full justify-start" onClick={() => { logout(); navigate({ to: '/' }); }}>
                <LogOut className="w-4 h-4 mr-2" />
                Log Out
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;