import React, { useState, useRef, useEffect } from 'react';
import { useApp } from './KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Upload, User, MapPin, Package, Settings, LogOut, Trash2, Plus, Edit } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { Link, useNavigate } from '@tanstack/react-router';
import { getOrdersByUserId, getAddressesByUserId, addAddress, updateAddress, deleteAddress, Address } from '@/lib/backend';

const Profile: React.FC = () => {
  const { currentUser, logout, updateUserProfile, deleteUserAccount } = useApp();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [userPhoto, setUserPhoto] = useState<string | null>(null);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: '',
    email: '',
    phone: '',
    bio: '',
  });

  const [orders, setOrders] = useState<any[]>([]);
  const [addresses, setAddresses] = useState<Address[]>([]);
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);
  const [addressForm, setAddressForm] = useState({
    type: 'Home' as 'Home' | 'Work' | 'Other',
    street: '',
    city: '',
    state: '',
    zip: '',
    phone: '',
    isDefault: false,
  });

  useEffect(() => {
    if (currentUser) {
      setProfileData({
        fullName: currentUser.fullName || '',
        email: currentUser.email || '',
        phone: currentUser.phone || '',
        bio: currentUser.bio || '',
      });
      setOrders(getOrdersByUserId(currentUser.uid));
      setAddresses(getAddressesByUserId(currentUser.uid));
    }
  }, [currentUser]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUserPhoto(reader.result as string);
        showSuccess('Profile photo updated! (Note: Photo not saved in this demo)');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = async () => {
    await updateUserProfile(profileData);
    setIsEditingProfile(false);
  };

  const handleAddressSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentUser) return;
    try {
      if (editingAddress) {
        await updateAddress(editingAddress.id, addressForm);
        showSuccess('Address updated successfully!');
      } else {
        await addAddress({ ...addressForm, userId: currentUser.uid });
        showSuccess('Address added successfully!');
      }
      setAddresses(getAddressesByUserId(currentUser.uid));
      setIsAddingAddress(false);
      setEditingAddress(null);
      setAddressForm({ type: 'Home', street: '', city: '', state: '', zip: '', phone: '', isDefault: false });
    } catch (err: any) {
      showError(err.message);
    }
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setAddressForm({
      type: address.type,
      street: address.street,
      city: address.city,
      state: address.state,
      zip: address.zip,
      phone: address.phone,
      isDefault: address.isDefault,
    });
    setIsAddingAddress(true);
  };

  const handleDeleteAddressClick = async (addressId: string) => {
    if (window.confirm('Are you sure you want to delete this address?')) {
      try {
        await deleteAddress(addressId);
        showSuccess('Address deleted successfully!');
        setAddresses(getAddressesByUserId(currentUser!.uid));
      } catch (err: any) {
        showError(err.message);
      }
    }
  };

  const handleCancelOrder = async (orderId: string) => {
    if (window.confirm('Are you sure you want to cancel this order?')) {
      showSuccess(`Order ${orderId} cancelled.`);
      setOrders(orders.map(o => o.id === orderId ? { ...o, status: 'Cancelled' } : o));
    }
  };

  const handleDeleteAccount = async () => {
    await deleteUserAccount();
    navigate({ to: '/' });
  };

  if (!currentUser) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h2>
        <p className="text-gray-600 mb-6">Please log in to view your profile.</p>
        <Link to="/login"><Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 px-8 rounded-full shadow-md transition-all duration-300">Login</Button></Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto py-8 space-y-6">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">My Profile</h1>
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-4"><TabsTrigger value="overview">Overview</TabsTrigger><TabsTrigger value="orders">Orders</TabsTrigger><TabsTrigger value="addresses">Addresses</TabsTrigger><TabsTrigger value="settings">Settings</TabsTrigger></TabsList>
        <TabsContent value="overview" className="space-y-6">
          <Card>
            <CardHeader><CardTitle className="flex items-center justify-between"><span>Profile Information</span><Button variant="outline" onClick={() => setIsEditingProfile(!isEditingProfile)}>{isEditingProfile ? 'Cancel' : 'Edit'}</Button></CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar className="w-24 h-24"><AvatarImage src={userPhoto || undefined} alt="Profile" /><AvatarFallback className="text-2xl">{currentUser.email ? currentUser.email[0].toUpperCase() : 'U'}</AvatarFallback></Avatar>
                <div><input type="file" ref={fileInputRef} onChange={handlePhotoUpload} className="hidden" accept="image/*" /><Button variant="outline" onClick={() => fileInputRef.current?.click()}><Upload className="w-4 h-4 mr-2" />Change Photo</Button></div>
              </div>
              {isEditingProfile ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div><Label htmlFor="fullName">Full Name</Label><Input id="fullName" value={profileData.fullName} onChange={(e) => setProfileData({ ...profileData, fullName: e.target.value })} /></div>
                  <div><Label htmlFor="email">Email</Label><Input id="email" type="email" value={profileData.email} disabled /></div>
                  <div><Label htmlFor="phone">Phone Number</Label><Input id="phone" value={profileData.phone} onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })} /></div>
                  <div><Label htmlFor="bio">Bio</Label><Textarea id="bio" value={profileData.bio} onChange={(e) => setProfileData({ ...profileData, bio: e.target.value })} /></div>
                  <Button onClick={handleSaveProfile} className="md:col-span-2">Save Changes</Button>
                </div>
              ) : (
                <div className="space-y-2"><p><strong>Email:</strong> {currentUser.email}</p><p><strong>Member Since:</strong> {new Date(currentUser.createdAt).toLocaleDateString()}</p><p><strong>Phone:</strong> {profileData.phone || 'Not provided'}</p><p><strong>Bio:</strong> {profileData.bio || 'No bio added.'}</p></div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
        <TabsContent value="orders" className="space-y-4">
          <h2 className="text-2xl font-semibold">Your Orders</h2>
          {orders.length === 0 ? <p>You have no past orders.</p> : (
            <div className="space-y-4">{orders.map((order) => (
              <Card key={order.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div><h3 className="font-semibold text-lg">Order {order.id}</h3><p className="text-gray-600">Placed on {new Date(order.createdAt).toLocaleDateString()}</p></div>
                    <Badge variant={order.status === 'Delivered' ? 'default' : order.status === 'Shipped' ? 'secondary' : 'outline'}>{order.status}</Badge>
                  </div>
                  <p className="text-gray-700 mb-2">Items: {order.items.map((i: any) => i.name).join(', ')}</p>
                  <p className="font-semibold text-lg">Total: ₹{order.totalAmount.toFixed(2)}</p>
                  {order.status !== 'Delivered' && order.status !== 'Cancelled' && <Button variant="destructive" size="sm" className="mt-4" onClick={() => handleCancelOrder(order.id)}>Cancel Order</Button>}
                </CardContent>
              </Card>
            ))}</div>
          )}
        </TabsContent>
        <TabsContent value="addresses" className="space-y-4">
          <div className="flex justify-between items-center"><h2 className="text-2xl font-semibold">Your Addresses</h2><Dialog open={isAddingAddress} onOpenChange={setIsAddingAddress}><DialogTrigger asChild><Button><Plus className="w-4 h-4 mr-2" />Add New Address</Button></DialogTrigger><DialogContent><DialogHeader><DialogTitle>{editingAddress ? 'Edit Address' : 'Add New Address'}</DialogTitle></DialogHeader><form onSubmit={handleAddressSubmit} className="space-y-4">
            <div><Label htmlFor="type">Type</Label><Input id="type" value={addressForm.type} onChange={(e) => setAddressForm({ ...addressForm, type: e.target.value as 'Home' | 'Work' | 'Other' })} /></div>
            <div><Label htmlFor="street">Street</Label><Input id="street" value={addressForm.street} onChange={(e) => setAddressForm({ ...addressForm, street: e.target.value })} required /></div>
            <div className="grid grid-cols-2 gap-4"><div><Label htmlFor="city">City</Label><Input id="city" value={addressForm.city} onChange={(e) => setAddressForm({ ...addressForm, city: e.target.value })} required /></div><div><Label htmlFor="zip">Zip</Label><Input id="zip" value={addressForm.zip} onChange={(e) => setAddressForm({ ...addressForm, zip: e.target.value })} required /></div></div>
            <div><Label htmlFor="phone">Phone</Label><Input id="phone" value={addressForm.phone} onChange={(e) => setAddressForm({ ...addressForm, phone: e.target.value })} required /></div>
            <div className="flex items-center space-x-2"><input type="checkbox" id="isDefault" checked={addressForm.isDefault} onChange={(e) => setAddressForm({ ...addressForm, isDefault: e.target.checked })} /><Label htmlFor="isDefault">Set as Default</Label></div>
            <Button type="submit" className="w-full">{editingAddress ? 'Update Address' : 'Add Address'}</Button>
          </form></DialogContent></Dialog></div>
          {addresses.length === 0 ? <p>You have no saved addresses.</p> : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">{addresses.map((address) => (
              <Card key={address.id}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-semibold flex items-center"><MapPin className="w-4 h-4 mr-2" />{address.type}{address.isDefault && <Badge variant="secondary" className="ml-2">Default</Badge>}</h3>
                      <p className="text-gray-700 mt-2">{address.street}<br />{address.city}, {address.state} {address.zip}<br />📞 {address.phone}</p>
                    </div>
                    <div className="flex space-x-2">
                      <Button variant="ghost" size="icon" onClick={() => handleEditAddress(address)}><Edit className="w-4 h-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => handleDeleteAddressClick(address.id)}><Trash2 className="w-4 h-4 text-red-500" /></Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}</div>
          )}
        </TabsContent>
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader><CardTitle>Account Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <Button variant="outline" className="w-full justify-start"><Settings className="w-4 h-4 mr-2" />Change Password (Demo)</Button>
              <Button variant="outline" className="w-full justify-start"><User className="w-4 h-4 mr-2" />Privacy Settings (Demo)</Button>
              <Button variant="destructive" className="w-full justify-start" onClick={handleDeleteAccount}><LogOut className="w-4 h-4 mr-2" />Delete Account</Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;