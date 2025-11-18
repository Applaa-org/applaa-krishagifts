import { type LucideIcon } from "luc<think>**Establishing Core Application Layout**

I'm now creating the `KrishaGiftApp` component to serve as the application's main layout. I've initiated Firebase authentication and Firestore integration with a real-time product data listener. Key states such as products, cart, and the current view are implemented.  I've started building the Header and Footer components to ensure a seamless navigation and branding, now. I will also incorporate `MadeWithApplaa` in the footer.


</think>ide-react";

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