// --- Data Type Definitions ---
export interface LocalUser {
  uid: string;
  email: string;
  passwordHash: string; // In a real app, this would be a hashed password
  fullName?: string;
  phone?: string;
  bio?: string;
  createdAt: string;
}

export interface Address {
  id: string;
  userId: string;
  type: 'Home' | 'Work' | 'Other';
  street: string;
  city: string;
  state: string;
  zip: string;
  phone: string; // Added phone number
  isDefault: boolean;
}

export interface Order {
  id: string;
  userId: string;
  items: { productId: string; name: string; quantity: number; price: number }[];
  totalAmount: number;
  status: 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled';
  shippingAddress: Address;
  paymentMethod: 'card' | 'upi';
  createdAt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  rating: number;
  reviews: number;
  isFeatured: boolean;
}

// --- Database Keys ---
const DB_KEYS = {
  USERS: 'krishagift_users',
  PRODUCTS: 'krishagift_products',
  CATEGORIES: 'krishagift_categories',
  ADDRESSES: 'krishagift_addresses',
  ORDERS: 'krishagift_orders',
} as const;

// --- Generic Database Helper ---
const getFromDB = <T>(key: string): T[] => {
  if (typeof window === 'undefined') return []; // SSR check
  const data = localStorage.getItem(key);
  return data ? JSON.parse(data) : [];
};

const saveToDB = <T>(key: string, data: T[]): void => {
  if (typeof window === 'undefined') return; // SSR check
  localStorage.setItem(key, JSON.stringify(data));
};

// --- User Operations ---
export const createUser = (user: Omit<LocalUser, 'uid' | 'createdAt'>): LocalUser => {
  const users = getFromDB<LocalUser>(DB_KEYS.USERS);
  if (users.find(u => u.email === user.email)) {
    throw new Error('An account with this email already exists.');
  }
  const newUser: LocalUser = {
    ...user,
    uid: `uid_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveToDB(DB_KEYS.USERS, users);
  return newUser;
};

export const findUserByEmail = (email: string): LocalUser | undefined => {
  const users = getFromDB<LocalUser>(DB_KEYS.USERS);
  return users.find(u => u.email === email);
};

export const updateUser = (uid: string, updates: Partial<LocalUser>): LocalUser => {
  const users = getFromDB<LocalUser>(DB_KEYS.USERS);
  const userIndex = users.findIndex(u => u.uid === uid);
  if (userIndex === -1) throw new Error('User not found.');
  const updatedUser = { ...users[userIndex], ...updates };
  users[userIndex] = updatedUser;
  saveToDB(DB_KEYS.USERS, users);
  return updatedUser;
};

export const deleteUser = (uid: string): void => {
  let users = getFromDB<LocalUser>(DB_KEYS.USERS);
  users = users.filter(u => u.uid !== uid);
  saveToDB(DB_KEYS.USERS, users);
  // Also delete user's addresses and orders
  deleteAddressesByUserId(uid);
  deleteOrdersByUserId(uid);
};

// --- Product Operations ---
export const getProducts = (): Product[] => {
  return getFromDB<Product>(DB_KEYS.PRODUCTS);
};

export const addProduct = (product: Omit<Product, 'id' | 'rating' | 'reviews'>): Product => {
  const products = getFromDB<Product>(DB_KEYS.PRODUCTS);
  const newProduct: Product = {
    ...product,
    id: `prod_${Date.now()}`,
    rating: 0,
    reviews: 0,
  };
  products.push(newProduct);
  saveToDB(DB_KEYS.PRODUCTS, products);
  return newProduct;
};

export const deleteProduct = (productId: string): void => {
  let products = getFromDB<Product>(DB_KEYS.PRODUCTS);
  products = products.filter(p => p.id !== productId);
  saveToDB(DB_KEYS.PRODUCTS, products);
};

// --- Address Operations ---
export const getAddressesByUserId = (userId: string): Address[] => {
  const addresses = getFromDB<Address>(DB_KEYS.ADDRESSES);
  return addresses.filter(a => a.userId === userId);
};

export const addAddress = (address: Omit<Address, 'id'>): Address => {
  const addresses = getFromDB<Address>(DB_KEYS.ADDRESSES);
  // If new address is default, unset other defaults
  if (address.isDefault) {
    addresses.forEach(a => {
      if (a.userId === address.userId) a.isDefault = false;
    });
  }
  const newAddress: Address = {
    ...address,
    id: `addr_${Date.now()}`,
  };
  addresses.push(newAddress);
  saveToDB(DB_KEYS.ADDRESSES, addresses);
  return newAddress;
};

export const updateAddress = (id: string, updates: Partial<Address>): Address => {
  const addresses = getFromDB<Address>(DB_KEYS.ADDRESSES);
  const addressIndex = addresses.findIndex(a => a.id === id);
  if (addressIndex === -1) throw new Error('Address not found.');
  const updatedAddress = { ...addresses[addressIndex], ...updates };
  addresses[addressIndex] = updatedAddress;
  saveToDB(DB_KEYS.ADDRESSES, addresses);
  return updatedAddress;
};

export const deleteAddress = (id: string): void => {
  let addresses = getFromDB<Address>(DB_KEYS.ADDRESSES);
  addresses = addresses.filter(a => a.id !== id);
  saveToDB(DB_KEYS.ADDRESSES, addresses);
};

const deleteAddressesByUserId = (userId: string): void => {
  let addresses = getFromDB<Address>(DB_KEYS.ADDRESSES);
  addresses = addresses.filter(a => a.userId !== userId);
  saveToDB(DB_KEYS.ADDRESSES, addresses);
};

// --- Order Operations ---
export const getOrdersByUserId = (userId: string): Order[] => {
  const orders = getFromDB<Order>(DB_KEYS.ORDERS);
  return orders.filter(o => o.userId === userId).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
};

export const createOrder = (order: Omit<Order, 'id' | 'createdAt'>): Order => {
  const orders = getFromDB<Order>(DB_KEYS.ORDERS);
  const newOrder: Order = {
    ...order,
    id: `ord_${Date.now()}`,
    createdAt: new Date().toISOString(),
  };
  orders.push(newOrder);
  saveToDB(DB_KEYS.ORDERS, orders);
  return newOrder;
};

export const updateOrderStatus = (orderId: string, status: Order['status']): Order => {
  const orders = getFromDB<Order>(DB_KEYS.ORDERS);
  const orderIndex = orders.findIndex(o => o.id === orderId);
  if (orderIndex === -1) throw new Error('Order not found.');
  const updatedOrder = { ...orders[orderIndex], status };
  orders[orderIndex] = updatedOrder;
  saveToDB(DB_KEYS.ORDERS, orders);
  return updatedOrder;
};

const deleteOrdersByUserId = (userId: string): void => {
  let orders = getFromDB<Order>(DB_KEYS.ORDERS);
  orders = orders.filter(o => o.userId !== userId);
  saveToDB(DB_KEYS.ORDERS, orders);
};

// --- Initialization ---
export const initializeDB = () => {
  // This function can be called once to seed the database with initial data if needed
  if (getFromDB<Product>(DB_KEYS.PRODUCTS).length === 0) {
    // Seed with initial products from initialData.json if localStorage is empty
    console.log('Seeding database with initial products...');
    // This part would be handled by the app on first load
  }
};