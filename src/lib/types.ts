import { type LucideIcon } from "lucide-react";

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[]; // Changed from imageUrl to images array
  category: string;
  rating: number;
  reviews: number;
  isFeatured: boolean;
};

export type CartItem = Product & {
  quantity: number;
};

export type Category = {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
};

export type AppView = 'home' | 'admin' | 'cart' | 'product-detail';