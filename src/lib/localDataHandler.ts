import initialData from '@/data/initialData.json';
import localDataTemplate from '@/data/localData.json';

// NOTE: In a real browser environment, direct file system access is restricted.
// This is a simulation for demonstration. In a real app, you'd use localStorage or a backend API.
// For this simulation, we'll use localStorage to persist data across sessions.

const LOCAL_DATA_KEY = 'krishagift_localData';
const INITIAL_DATA_KEY = 'krishagift_initialData';

// Initialize data in localStorage if it doesn't exist
const initializeData = () => {
  if (!localStorage.getItem(INITIAL_DATA_KEY)) {
    localStorage.setItem(INITIAL_DATA_KEY, JSON.stringify(initialData));
  }
  if (!localStorage.getItem(LOCAL_DATA_KEY)) {
    localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(localDataTemplate));
  }
};

initializeData();

export const readLocalData = () => {
  const data = localStorage.getItem(LOCAL_DATA_KEY);
  return data ? JSON.parse(data) : localDataTemplate;
};

export const writeLocalData = (data: any) => {
  localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(data));
};

export const readInitialData = () => {
  const data = localStorage.getItem(INITIAL_DATA_KEY);
  return data ? JSON.parse(data) : initialData;
};

// --- Specific Data Handlers ---

// Users
export const getUsers = () => readLocalData().users;
export const saveUser = (user: any) => {
  const data = readLocalData();
  data.users.push(user);
  writeLocalData(data);
};
export const findUserByEmail = (email: string) => {
  const users = getUsers();
  return users.find((u: any) => u.email === email);
};

// Addresses
export const getAddresses = () => readLocalData().addresses;
export const saveAddress = (address: any) => {
  const data = readLocalData();
  data.addresses.push(address);
  writeLocalData(data);
};

// Categories
export const getLocalCategories = () => readLocalData().categories;
export const saveLocalCategory = (category: any) => {
  const data = readLocalData();
  data.categories.push(category);
  writeLocalData(data);
};