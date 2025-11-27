import React, { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Trash2, Upload } from 'lucide-react';
import { showSuccess, showError } from '@/utils/toast';
import { readInitialData } from '@/lib/localDataHandler';
import { addProduct } from '@/lib/backend';
import { useApp } from '@/pages/KrishaGiftApp';

export const AdminPanel: React.FC = () => {
  const { setProducts } = useApp();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [imageUrls, setImageUrls] = useState<string[]>(['']);
  const [category, setCategory] = useState('');
  const [isFeatured, setIsFeatured] = useState(false);
  const [loading, setLoading] = useState(false);

  const initialData = readInitialData();
  const categories = initialData.categories;

  const handleAddImageField = () => setImageUrls([...imageUrls, '']);
  const handleRemoveImageField = (index: number) => setImageUrls(imageUrls.filter((_, i) => i !== index));
  const handleImageUrlChange = (index: number, value: string) => {
    const newUrls = [...imageUrls];
    newUrls[index] = value;
    setImageUrls(newUrls);
  };
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const simulatedUrl = `https://fakeimg.pl/600x400?text=${encodeURIComponent(file.name)}`;
      setImageUrls([...imageUrls, simulatedUrl]);
      showSuccess(`Image "${file.name}" uploaded successfully!`);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const validImageUrls = imageUrls.filter(url => url.trim() !== '');
      if (validImageUrls.length === 0) {
        showError('Please provide at least one image URL or upload an image.');
        return;
      }
      const newProduct = await addProduct({
        name,
        description,
        price: parseFloat(price),
        images: validImageUrls,
        category,
        isFeatured,
      });
      setProducts(prev => [...prev, newProduct]);
      showSuccess('Product added successfully!');
      // Clear form
      setName(''); setDescription(''); setPrice(''); setImageUrls(['']); setCategory(''); setIsFeatured(false);
    } catch (err: any) {
      console.error('Error adding product:', err);
      showError(err.message || 'Failed to add product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
      <CardHeader><CardTitle className="text-3xl font-bold text-center text-gray-800">Add New Product</CardTitle></CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Form fields remain the same, just ensure they are controlled correctly */}
          <div><Label htmlFor="name">Product Name</Label><Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Elegant Rose Bouquet" required className="mt-1 focus:border-pink-300 focus:ring-pink-300" /></div>
          <div><Label htmlFor="description">Description</Label><Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="A detailed description..." required rows={4} className="mt-1 focus:border-pink-300 focus:ring-pink-300" /></div>
          <div><Label htmlFor="price">Price (₹)</Label><Input id="price" type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} placeholder="e.g., 499.99" required className="mt-1 focus:border-pink-300 focus:ring-pink-300" /></div>
          <div>
            <Label>Image URLs</Label>
            {imageUrls.map((url, index) => (
              <div key={index} className="flex items-center gap-2 mt-2">
                <Input type="text" value={url} onChange={(e) => handleImageUrlChange(index, e.target.value)} placeholder="https://example.com/image.jpg" className="flex-grow" />
                {imageUrls.length > 1 && <Button type="button" variant="outline" size="icon" onClick={() => handleRemoveImageField(index)}><Trash2 className="h-4 w-4" /></Button>}
              </div>
            ))}
            <Button type="button" variant="outline" onClick={handleAddImageField} className="mt-2"><Plus className="h-4 w-4 mr-2" /> Add More URL Field</Button>
          </div>
          <div>
            <Label htmlFor="imageUpload">Or Upload Image from System</Label>
            <div className="mt-1"><Input id="imageUpload" type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
              <Button type="button" variant="outline" onClick={() => document.getElementById('imageUpload')?.click()} className="w-full"><Upload className="h-4 w-4 mr-2" /> Choose File to Upload</Button>
            </div>
          </div>
          <div>
            <Label htmlFor="category">Category</Label>
            <Select onValueChange={setCategory} value={category} required>
              <SelectTrigger className="w-full mt-1 focus:ring-pink-300"><SelectValue placeholder="Select a category" /></SelectTrigger>
              <SelectContent>{categories.map((cat) => (<SelectItem key={cat.id} value={cat.name}>{cat.name}</SelectItem>))}</SelectContent>
            </Select>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox id="isFeatured" checked={isFeatured} onCheckedChange={(checked) => setIsFeatured(checked as boolean)} className="border-gray-300 data-[state=checked]:bg-pink-600 data-[state=checked]:text-white" />
            <Label htmlFor="isFeatured">Mark as Featured</Label>
          </div>
          <Button type="submit" className="w-full bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-105" disabled={loading}>{loading ? 'Adding Product...' : 'Add Product'}</Button>
        </form>
      </CardContent>
    </Card>
  );
};