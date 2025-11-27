import React, { useState } from 'react';
import { AdminPanel } from '@/components/AdminPanel';
import { AdminProductList } from '@/components/AdminProductList';

const Admin: React.FC = () => {
  const [refreshKey, setRefreshKey] = useState(0);

  const handleProductAdded = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        Admin Panel
      </h1>
      <AdminPanel onProductAdded={handleProductAdded} />
      <AdminProductList key={refreshKey} />
    </div>
  );
};

export default Admin;