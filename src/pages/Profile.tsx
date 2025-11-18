import React from 'react';
import { useApp } from './KrishaGiftApp';
import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';

const Profile: React.FC = () => {
  const { currentUser } = useApp();

  if (!currentUser) {
    return (
      <div className="text-center py-12 bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-4">Access Denied</h2>
        <p className="text-gray-600 mb-6">Please log in to view your profile.</p>
        <Link to="/login">
          <Button className="bg-pink-600 hover:bg-pink-700 text-white text-lg py-3 px-8 rounded-full shadow-md transition-all duration-300">
            Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 lg:p-12 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-8 bg-clip-text text-transparent bg-gradient-to-r from-pink-500 to-rose-500">
        My Profile
      </h1>
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 text-2xl font-bold">
            {currentUser.email ? currentUser.email[0].toUpperCase() : 'U'}
          </div>
          <div>
            <p className="text-xl font-semibold text-gray-800">{currentUser.email}</p>
            <p className="text-gray-600 text-sm">Member since: {currentUser.metadata.creationTime ? new Date(currentUser.metadata.creationTime).toLocaleDateString() : 'N/A'}</p>
          </div>
        </div>
        <p className="text-gray-700">
          This is your personal profile page. Here you can manage your account settings, view past orders, and update your preferences.
        </p>
        {/* Add more profile details or actions here */}
        <div className="flex justify-end">
          <Button variant="outline" className="border-pink-300 text-pink-600 hover:bg-pink-50 hover:text-pink-700">
            Edit Profile
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Profile;