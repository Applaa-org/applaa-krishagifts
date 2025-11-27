import React from 'react';
import { AdminPanel } from '@/components/AdminPanel';
import { AdminProductList } from '@/components/AdminProductList'; // New import

const Admin: React.FC = () => {
  return (
    <div className="container mx-auto px-4 py-8 space-y-12">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        Admin Panel
      </h1>
      <AdminPanel /> {/* Component for adding new products */}
      <AdminProductList /> {/* Component for viewing and removing products */}
    </div>
  );
};

export default Admin;