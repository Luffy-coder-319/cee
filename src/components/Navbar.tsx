import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Cake, User } from 'lucide-react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <Cake className="h-8 w-8 text-pink-600" />
              <span className="text-2xl font-bold text-gray-900">Cee's Bakery</span>
            </Link>
          </div>

          <div className="hidden sm:flex items-center space-x-8">
            <Link 
              to="/" 
              className="text-gray-600 hover:text-pink-600 transition-colors"
            >
              Home
            </Link>
            <Link 
              to="/gallery" 
              className="text-gray-600 hover:text-pink-600 transition-colors"
            >
              Gallery
            </Link>
            <Link 
              to="/about-chef" 
              className="text-gray-600 hover:text-pink-600 transition-colors"
            >
              About Chef
            </Link>
            <Link 
              to="/cart" 
              className="text-gray-600 hover:text-pink-600 transition-colors flex items-center space-x-2"
            >
              <ShoppingCart className="h-5 w-5" />
              <span>Cart</span>
            </Link>
          </div>

          <div className="flex items-center space-x-4">
            <Link 
              to="/checkout" 
              className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-pink-600 hover:bg-pink-700 transition-colors"
            >
              Checkout
            </Link>
          </div>

          <div className="flex items-center sm:hidden">
            <button className="text-gray-600 hover:text-pink-600 transition-colors">
              <User className="h-6 w-6" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
