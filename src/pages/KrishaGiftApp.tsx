import React, { useState, useEffect, createContext, useContext } from 'react';
import { Outlet } from '@tanstack/react-router';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Product, CartItem, AppView } from '@/lib/types';
import { getProducts as getBackendProducts, createUser, findUserByEmail, updateUser, deleteUser, LocalUser } from '@/lib/backend';
import { readInitialData } from '@/lib/localDataHandler'; // Keep for initial product seeding
import { showSuccess, showError } from '@/utils/toast';

interface AppContextType {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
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
  updateUserProfile: (updates: Partial<LocalUser>) => Promise<void>;
  deleteUserAccount: () => Promise<void>;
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
  const [currentUser, setCurrentUser] = useState<LocalUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [currentView, setView] = useState<AppView>('home');
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    // Initialize products from backend, fallback to initialData if empty
    let fetchedProducts = getBackendProducts();
    if (fetchedProducts.length === 0) {
      const initialData = readInitialData();
      fetchedProducts = initialData.products;
      // In a real app, you'd call a backend function to seed these
    }
    setProducts(fetchedProducts);

    // Check for logged-in user in localStorage
    const savedUser = localStorage.getItem('krishagift_currentUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        // Re-fetch user data to ensure it's the latest
        const freshUser = findUserByEmail(user.email);
        if (freshUser) {
          setCurrentUser(freshUser);
        } else {
          // User might have been deleted, clear local storage
          localStorage.removeItem('krishagift_currentUser');
        }
      } catch (e) {
        console.error('Failed to parse saved user', e);
        localStorage.removeItem('krishagift_currentUser');
      }
    }
    setLoading(false);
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
    if (user && user.passwordHash === password) {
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
    try {
      const newUser = createUser({ email, passwordHash: password });
      setCurrentUser(newUser);
      localStorage.setItem('krishagift_currentUser', JSON.stringify(newUser));
      showSuccess('Account created successfully!');
      return true;
    } catch (e: any) {
      showError(e.message);
      return false;
    }
  };

  const logout = () => {
    setCurrentUser(null);
    localStorage.removeItem('krishagift_currentUser');
    showSuccess('Logged out successfully!');
  };

  const updateUserProfile = async (updates: Partial<LocalUser>): Promise<void> => {
    if (!currentUser) return;
    try {
      const updatedUser = updateUser(currentUser.uid, updates);
      setCurrentUser(updatedUser);
      localStorage.setItem('krishagift_currentUser', JSON.stringify(updatedUser));
      showSuccess('Profile updated successfully!');
    } catch (e: any) {
      showError(e.message);
    }
  };

  const deleteUserAccount = async (): Promise<void> => {
    if (!currentUser) return;
    if (window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) {
      try {
        deleteUser(currentUser.uid);
        logout();
        showSuccess('Your account has been deleted.');
      } catch (e: any) {
        showError(e.message);
      }
    }
  };

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const appContextValue: AppContextType = {
    products: filteredProducts,
    setProducts,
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
    updateUserProfile,
    deleteUserAccount,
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