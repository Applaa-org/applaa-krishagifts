import React from 'react';
import { MadeWithApplaa } from '@/components/made-with-applaa';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white/90 backdrop-blur-xl border-t border-gray-200/50 py-6 mt-12">
      <div className="container mx-auto px-4 text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} KrishaGift. All rights reserved.</p>
        <MadeWithApplaa />
      </div>
    </footer>
  );
};