import React from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Search, User, ShoppingCart, Crown, LogOut, Settings } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { categories } from '@/data/products';
import { getAuth, signOut, User as FirebaseUser } from 'firebase/auth';
import { showSuccess, showError } from '@/utils/toast';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';

interface HeaderProps {
  cartItemCount: number;
  onSearch: (query: string) => void;
  currentUser: FirebaseUser | null;
}

export const Header: React.FC<HeaderProps> = ({ cartItemCount, onSearch, currentUser }) => {
  const [searchQuery, setSearchQuery] = React.useState('');
  const navigate = useNavigate();
  const auth = getAuth();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
      showSuccess('Logged out successfully!');
      navigate({ to: '/' });
    } catch (error: any) {
      console.error('Logout error:', error);
      showError(error.message || 'Failed to log out.');
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl shadow-lg border-b border-pink-100/50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          {/* Logo and Site Name */}
          <Link to="/" className="flex items-center space-x-2 min-w-max">
            <div className="w-10 h-10 bg-gradient-to-r from-pink-500 to-rose-500 rounded-lg flex items-center justify-center shadow-md">
              <Crown className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-extrabold bg-gradient-to-r from-pink-500 to-rose-500 bg-clip-text text-transparent">
              KrishaGift
            </span>
          </Link>

          {/* Primary Navigation Links (Desktop) */}
          <nav className="hidden lg:flex items-center space-x-6 flex-grow justify-center">
            {categories.map((category) => (
              <Link
                key={category.id}
                to="/category/$categoryId"
                params={{ categoryId: category.id }}
                className="text-gray-700 hover:text-pink-600 transition-colors font-medium text-base"
              >
                {category.name}
              </Link>
            ))}
          </nav>

          {/* Search Input and Icon Buttons */}
          <div className="flex items-center space-x-4 min-w-max">
            <form onSubmit={handleSearchSubmit} className="relative hidden md:block">
              <Input
                type="text"
                placeholder="Search gifts..."
                className="pl-10 pr-4 py-2 rounded-full border border-gray-200 focus:border-pink-300 focus:ring-1 focus:ring-pink-300 transition-all duration-200 w-48 lg:w-64"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </form>

            {/* User Profile/Login Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full hover:bg-pink-50">
                  <User className="w-5 h-5 text-gray-600 hover:text-pink-600" />
                  <span className="sr-only">User Profile</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                {currentUser ? (
                  <>
                    <DropdownMenuLabel>
                      {currentUser.email || 'My Account'}
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={() => navigate({ to: '/profile' })}>
                      <Settings className="mr-2 h-4 w-4" />
                      <span>Profile</span>
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </>
                ) : (
                  <>
                    <DropdownMenuItem onClick={() => navigate({ to: '/login' })}>
                      Login
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate({ to: '/signup' })}>
                      Sign Up
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <Link to="/cart" className="relative">
              <Button variant="ghost" size="icon" className="rounded-full hover:bg-pink-50">
                <ShoppingCart className="w-5 h-5 text-gray-600 hover:text-pink-600" />
                <span className="sr-only">Shopping Cart</span>
              </Button>
              {cartItemCount > 0 && (
                <Badge
                  variant="destructive"
                  className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 rounded-full text-xs"
                >
                  {cartItemCount}
                </Badge>
              )}
            </Link>

            <Link to="/admin">
              <Button variant="outline" className="hidden md:inline-flex border-pink-300 text-pink-600 hover:bg-pink-50 hover:text-pink-700">
                Admin Panel
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
};