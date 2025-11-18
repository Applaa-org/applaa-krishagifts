import { type LucideIcon } from "lucide-react";
import { Flower, Cake, Gift, Heart, Star } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  category: string;
  rating: number;
  reviews: number;
  isFeatured: boolean;
};

export type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
};

export const categories: Category[] = [
  { id: "flowers", name: "Flowers", icon: Flower, description: "Fresh blooms for every occasion." },
  { id: "cakes", name: "Cakes", icon: Cake, description: "Delicious cakes for celebrations." },
  { id: "personalized", name: "Personalized", icon: Gift, description: "Unique gifts tailored just for them." },
  { id: "chocolates", name: "Chocolates", icon: Heart, description: "Sweet treats for your loved ones." },
  { id: "hampers", name: "Hampers", icon: Star, description: "Curated gift hampers for special moments." },
];

export const products: Product[] = [
  {
    id: "prod-1",
    name: "Elegant Rose Bouquet",
    description: "A stunning bouquet of fresh red roses, perfect for expressing love and affection. Hand-picked and beautifully arranged.",
    price: 49.99,
    imageUrl: "https://picsum.photos/id/1084/600/400",
    category: "Flowers",
    rating: 4.8,
    reviews: 120,
    isFeatured: true,
  },
  {
    id: "prod-2",
    name: "Decadent Chocolate Truffle Cake",
    description: "Rich and moist chocolate truffle cake, layered with creamy ganache. A delightful treat for any celebration.",
    price: 34.50,
    imageUrl: "https://picsum.photos/id/1060/600/400",
    category: "Cakes",
    rating: 4.9,
    reviews: 95,
    isFeatured: true,
  },
  {
    id: "prod-3",
    name: "Custom Engraved Photo Frame",
    description: "Personalize your memories with a beautifully engraved wooden photo frame. A timeless gift for any occasion.",
    price: 29.00,
    imageUrl: "https://picsum.photos/id/1074/600/400",
    category: "Personalized",
    rating: 4.7,
    reviews: 78,
    isFeatured: false,
  },
  {
    id: "prod-4",
    name: "Assorted Gourmet Chocolates Box",
    description: "A luxurious selection of handcrafted gourmet chocolates, perfect for gifting or indulging yourself.",
    price: 25.75,
    imageUrl: "https://picsum.photos/id/1080/600/400",
    category: "Chocolates",
    rating: 4.6,
    reviews: 60,
    isFeatured: false,
  },
  {
    id: "prod-5",
    name: "Spa Day Relaxation Hamper",
    description: "Indulge in ultimate relaxation with this curated spa hamper, featuring bath bombs, essential oils, and a plush towel.",
    price: 75.00,
    imageUrl: "https://picsum.photos/id/1070/600/400",
    category: "Hampers",
    rating: 4.9,
    reviews: 110,
    isFeatured: true,
  },
  {
    id: "prod-6",
    name: "Birthday Blast Cake",
    description: "A vibrant and fun birthday cake, decorated with colorful sprinkles and a delicious vanilla flavor. Serves 8-10.",
    price: 39.99,
    imageUrl: "https://picsum.photos/id/1069/600/400",
    category: "Cakes",
    rating: 4.7,
    reviews: 85,
    isFeatured: false,
  },
  {
    id: "prod-7",
    name: "Premium Orchid Plant",
    description: "An elegant and long-lasting orchid plant, perfect for adding a touch of sophistication to any home or office.",
    price: 55.00,
    imageUrl: "https://picsum.photos/id/1083/600/400",
    category: "Flowers",
    rating: 4.8,
    reviews: 70,
    isFeatured: false,
  },
  {
    id: "prod-8",
    name: "Personalized Leather Wallet",
    description: "A high-quality leather wallet that can be customized with initials. A practical and stylish gift.",
    price: 65.00,
    imageUrl: "https://picsum.photos/id/1076/600/400",
    category: "Personalized",
    rating: 4.9,
    reviews: 100,
    isFeatured: true,
  },
];