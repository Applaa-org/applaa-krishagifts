import React from 'react';
import { useApp } from '@/pages/KrishaGiftApp';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Trash2, Edit } from 'lucide-react';
import { deleteDoc, doc, getFirestore } from 'firebase/firestore';
import { showError, showSuccess } from '@/utils/toast';

const db = getFirestore();

export const AdminProductList: React.FC = () => {
  const { products, loading, error } = useApp();

  const handleDeleteProduct = async (productId: string, productName: string) => {
    if (!window.confirm(`Are you sure you want to delete "${productName}"?`)) {
      return;
    }
    try {
      await deleteDoc(doc(db, 'products', productId));
      showSuccess(`Product "${productName}" deleted successfully!`);
    } catch (err) {
      console.error('Error deleting product:', err);
      showError(`Failed to delete product "${productName}".`);
    }
  };

  if (loading) return <p>Loading products...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Manage Products</h2>
      {products.length === 0 ? (
        <p className="text-center text-gray-600">No products found. Add some using the form above!</p>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[80px]">Image</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead className="text-right">Price</TableHead>
                <TableHead className="text-center">Featured</TableHead>
                <TableHead className="text-center">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>
                    <img src={product.images[0]} alt={product.name} className="w-16 h-16 object-cover rounded-md" />
                  </TableCell>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.category}</TableCell>
                  <TableCell className="text-right">${product.price.toFixed(2)}</TableCell>
                  <TableCell className="text-center">{product.isFeatured ? 'Yes' : 'No'}</TableCell>
                  <TableCell className="text-center">
                    <div className="flex items-center justify-center space-x-2">
                      {/* <Button variant="ghost" size="icon" className="text-blue-500 hover:text-blue-700">
                        <Edit className="w-4 h-4" />
                      </Button> */}
                      <Button
                        variant="ghost"
                        size="icon"
                        className="text-red-500 hover:text-red-700"
                        onClick={() => handleDeleteProduct(product.id, product.name)}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}
    </div>
  );
};