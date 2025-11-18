import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { addDoc, collection } from 'firebase/firestore';
import { getFirestore } from 'firebase/firestore';
import { showSuccess, showError } from '@/utils/toast';
import { categories } from '@/data/products'; // Assuming categories are defined here
import { Product } from '@/lib/types';

const db = getFirestore(); // Get Firestore instance

export const AdminPanel: React.FC = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrlsInput, setImageUrlsInput] = useState(''); // Changed to input string
  const [category, setCategory] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const images = imageUrlsInput.split(',').map(url => url.trim()).filter(url => url !== '');

      if (images.length === 0) {
        showError('Please provide at least one image URL.');
        setLoading(false);
        return;
      }

      const newProduct: Omit<Product, 'id' | 'rating' | 'reviews'> = {
        name,
        description,
        price: parseFloat(price),
        images, // Use the array of images
        category,
        isFeatured,
      };

      await addDoc(collection(db, 'products'), {
        ...newProduct,
        rating: 0, // Default rating for new products
        reviews: 0, // Default reviews for new products
      });

      showSuccess('Product added successfully!');
      // Clear form
      setName('');
      setDescription('');
      setPrice('');
      setImageUrlsInput('');
      setCategory('');
      setIsFeatured(false);
    } catch (err) {
      console.error('Error adding product:', err);
      showError('Failed to add product. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Add New Product</h2>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <Label htmlFor="name" className="text-gray-700">Product Name</Label>
          <Input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Elegant Rose Bouquet"
            required
            className="mt-1 focus:border-pink-300 focus:ring-pink-300"
          />
        </div>
        <div>
          <Label htmlFor="description" className="text-gray-700">Description</Label>
          <Textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="A detailed description of the product..."
            required
            rows={4}
            className="mt-1 focus:border-pink-300 focus:ring-pink-300"
          />
        </div>
        <div>
          <Label htmlFor="price" className="text-gray-700">Price</Label>
          <Input
            id="price"
            type="number"
            step="0.01"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="e.g., 49.99"
            required
            className="mt-1 focus:border-pink-300 focus:ring-pink-300"
          />
        </div>
        <div>
          <Label htmlFor="imageUrlsInput" className="text-gray-700">Image URLs (comma-separated)</Label>
          <Input
            id="imageUrlsInput"
            type="text"
            value={imageUrlsInput}
            onChange={(e) => setImageUrlsInput(e.target.value)}
            placeholder="e.g., https://img1.com/a.jpg, https://img2.com/b.jpg"
            required
            className="mt-1 focus:border-pink-300 focus:ring-pink-300"
          />
        </div>
        <div>
          <Label htmlFor="category" className="text-gray-700">Category</Label>
          <Select onValueChange={setCategory} value={category} required>
            <SelectTrigger className="w-full mt-1 focus:ring-pink-300">
              <SelectValue placeholder="Select a category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.id} value={cat.name}>
                  {cat.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center space-x-2">
          <Checkbox
            id="isFeatured"
            checked={isFeatured}
            onCheckedChange={(checked) => setIsFeatured(checked as boolean)}
            className="border-gray-300 data-[state=checked]:bg-pink-600 data-[state=checked]:text-white"
          />
          <Label htmlFor="isFeatured" className="text-gray-700">Mark as Featured</Label>
        </div>
        <Button
          type="submit"
          className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105"
          disabled={loading}
        >
          {loading ? 'Adding Product...' : 'Add Product'}
        </Button>
      </form>
    </div>
  );
};