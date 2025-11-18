import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from '@tanstack/react-router';

export const HeroBanner: React.FC = () => {
  return (
    <section className="relative w-full bg-pink-100 rounded-3xl shadow-2xl overflow-hidden p-8 md:p-16 lg:p-24 text-center flex flex-col items-center justify-center min-h-[400px] lg:min-h-[500px]">
      <div className="absolute inset-0 bg-gradient-to-br from-pink-50 to-rose-50 opacity-70"></div>
      <div className="relative z-10 max-w-3xl mx-auto">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-pink-600 to-rose-600 drop-shadow-md">
          Gifts of Joy, Delivered with Love.
        </h1>
        <p className="text-lg md:text-xl text-gray-700 mb-10 max-w-2xl mx-auto">
          Discover the perfect present for every occasion. From exquisite flowers to personalized treasures, make every moment unforgettable.
        </p>
        <Link to="/">
          <Button className="bg-pink-600 hover:bg-pink-700 text-white text-xl py-4 px-10 rounded-full shadow-xl transition-all duration-300 transform hover:scale-105 hover:shadow-2xl">
            Shop Now
          </Button>
        </Link>
      </div>
    </section>
  );
};