import React, { useState, useEffect, createContext, useContext } from 'react';
import { Outlet } from '@tanstack/react-router';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Product, CartItem, AppView } from '@/lib/types';
import { initializeApp } from 'firebase/app';
import { getAuth, onAuthStateChanged, User as FirebaseUser } from 'firebase/auth';
import { getFirestore, collection, onSnapshot, query } from 'firebase/firestore';
import { showSuccess, showError } from '@/utils/toast';

// Firebase configuration (replace with your actual config)
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_AUTH_DOMAIN",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_STORAGE_BUCKET",
  messagingSenderId: "YOUR_MESSAGING_SENDER_ID",
  appId: "YOUR_APP_ID"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void; // Updated to accept quantity
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  currentUser: FirebaseUser | null;
  loading: boolean;
  error: string | null;
  currentView: AppView;
  setView: (view: AppView) => void;
  handleSearch: (query: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};

const KrishaGiftApp: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [currentUser, setCurrentUser] = useState<FirebaseUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setView] = useState<AppView>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    // Firebase Auth Listener
    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });

    // Firebase Firestore Listener for Products
    const productsCollectionRef = collection(db, 'products');
    const q = query(productsCollectionRef);

    const unsubscribeFirestore = onSnapshot(q, (snapshot) => {
      const fetchedProducts: Product[] = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      } as Product));
      setProducts(fetchedProducts);
      setLoading(false);
      showSuccess("Products updated in real-time!");
    }, (err) => {
      console.error("Error fetching products:", err);
      setError("Failed to load products.");
      setLoading(false);
      showError("Failed to load products.");
    });

    return () => {
      unsubscribeAuth();
      unsubscribeFirestore();
    };
  }, []);

  const addToCart = (product: Product, quantity: number = 1) => { // Updated to accept quantity
    setCart((prevCart) => {
      const existingItem = prevCart.find((item) => item.id === product.id);
      if (existingItem) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        showSuccess(`${product.name} added to cart!`);
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
    showSuccess("Item removed from cart.");
  };

  const updateCartQuantity = (productId: string, quantity: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      )
    );
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    // In a real app, you might navigate to a search results page or filter the current view
    console.log("Searching for:", query);
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const appContextValue: AppContextType = {
    products: filteredProducts, // Provide filtered products
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    currentUser,
    loading,
    error,
    currentView,
    setView,
    handleSearch,
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50">
        <p className="text-lg text-pink-600 font-semibold">Loading application...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-pink-50 to-rose-50">
        <p className="text-lg text-red-600 font-semibold">Error: {error}</p>
      </div>
    );
  }

  return (
    <AppContext.Provider value={appContextValue}>
      <div className="min-h-screen flex flex-col bg-gradient-to-br from-pink-50 to-rose-50">
        <Header cartItemCount={cart.length} onSearch={handleSearch} currentUser={currentUser} />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Outlet /> {/* This is where nested routes will render */}
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
};

export default KrishaGiftApp;