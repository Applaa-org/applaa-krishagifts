import React, { useState, useEffect, createContext, useContext } from 'react';
import { Outlet } from '@tanstack/react-router';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Product, CartItem, AppView } from '@/lib/types';
import { readInitialData, getUsers, saveUser, findUserByEmail } from '@/lib/localDataHandler'; // Added missing imports
import { showSuccess, showError } from '@/utils/toast'; // Added missing import
import { User as FirebaseUser } from 'firebase/auth'; // Keep type for compatibility

// Define a simple User type for our local storage
interface LocalUser {
  uid: string;
  email: string;
  passwordHash: string; // In a real app, NEVER store plain text passwords
  createdAt: string; // Add creation timestamp
}

interface AppContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateCartQuantity: (productId: string, quantity: number) => void;
  currentUser: LocalUser | null;
  loading: boolean;
  error: string | null;
  currentView: AppView;
  setView: (view: AppView) => void;
  handleSearch: (query: string) => void;
  login: (email: string, password: string) => Promise<boolean>;
  signup: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Export the useApp hook so other components can use it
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
  const [currentUser, setCurrentUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setView] = useState<AppView>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Load initial data instantly on mount
  useEffect(() => {
    try {
      const initialData = readInitialData();
      setProducts(initialData.products);
      // Simulate a brief loading state for better UX, then remove it
      setTimeout(() => setLoading(false), 300);
    } catch (err) {
      console.error("Failed to load initial data:", err);
      setError("Failed to load products.");
      setLoading(false);
    }

    // Check for a logged-in user in localStorage (or session)
    const savedUser = localStorage.getItem('krishagift_currentUser');
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser));
    }
  }, []);

  const addToCart = (product: Product, quantity: number = 1) => {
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
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    const user = findUserByEmail(email);
    if (user && user.passwordHash === password) { // Simplified check
      setCurrentUser(user);
      localStorage.setItem('krishagift_currentUser', JSON.stringify(user));
      showSuccess('Logged in successfully!');
      return true;
    } else {
      showError('Invalid email or password.');
      return false;
    }
  };

  const signup = async (email: string, password: string): Promise<boolean> => {
    if (findUserByEmail(email)) {
      showError('An account with this email already exists.');
      return false;
    }
    const newUser: LocalUser = {
      uid: `uid_${Date.now()}`,
      email,
      passwordHash: password, // Simplified
      createdAt: new Date().toISOString(), // Add creation time
    };
    saveUser(newUser);
    setCurrentUser(newUser);
    localStorage.setItem('krishagift_currentUser', JSON.stringify(newUser));
    showSuccess('Account created successfully!');
    return true;
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('krishagift_currentUser');
    showSuccess('Logged out successfully!');
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const appContextValue: AppContextType = {
    products: filteredProducts,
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
    login,
    signup,
    logout,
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
          <Outlet />
        </main>
        <Footer />
      </div>
    </AppContext.Provider>
  );
};

export default KrishaGiftApp;