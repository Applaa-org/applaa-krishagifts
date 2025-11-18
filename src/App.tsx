import * as React from 'react'
import {
  createRouter,
  RouterProvider,
  createRootRoute,
  createRoute as createTanStackRoute,
  Outlet,
  NotFoundRoute,
} from '@tanstack/react-router'
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Import pages and main app component
import KrishaGiftApp from "./pages/KrishaGiftApp";
import Home from "./pages/Home";
import Admin from "./pages/Admin";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import NotFound from "./pages/NotFound";
import CategoryPage from './pages/CategoryPage';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Profile from './pages/Profile';
import Checkout from './pages/Checkout'; // New import

const queryClient = new QueryClient();

// Create root route with KrishaGiftApp as the layout
const rootRoute = createRootRoute({
  component: () => (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        {/* KrishaGiftApp is the main layout component and renders the Outlet internally */}
        <KrishaGiftApp />
      </TooltipProvider>
    </QueryClientProvider>
  ),
})

// Create index route (Home page)
const indexRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: Home,
})

// Create Admin route
const adminRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/admin',
  component: Admin,
})

// Create Product Detail route
const productDetailRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/product/$productId',
  component: ProductDetail,
})

// Create Cart route
const cartRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/cart',
  component: Cart,
})

// Create Category route
const categoryRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/category/$categoryId',
  component: CategoryPage,
})

// Authentication routes
const loginRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: Login,
})

const signupRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/signup',
  component: Signup,
})

const forgotPasswordRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/forgot-password',
  component: ForgotPassword,
})

// Profile route
const profileRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/profile',
  component: Profile,
})

// Checkout route
const checkoutRoute = createTanStackRoute({
  getParentRoute: () => rootRoute,
  path: '/checkout',
  component: Checkout,
})

// Create a 404 Not Found route
const notFoundRoute = new NotFoundRoute({
  getParentRoute: () => rootRoute,
  component: NotFound,
})

// Create route tree
const routeTree = rootRoute.addChildren([
  indexRoute,
  adminRoute,
  productDetailRoute,
  cartRoute,
  categoryRoute,
  loginRoute,
  signupRoute,
  forgotPasswordRoute,
  profileRoute,
  checkoutRoute, // New route
]);

// Create router with proper TypeScript configuration
const router = createRouter({
  routeTree,
  notFoundRoute, // Add the 404 route here
  defaultPreload: 'intent' as const,
  defaultPreloadStaleTime: 0,
})

// Register router for type safety
declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}

const App = () => <RouterProvider router={router} />

export default App;