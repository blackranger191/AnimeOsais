
import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import CartIcon from './CartIcon';

const Header: React.FC = () => {
  return (
    <header className="bg-surface/80 backdrop-blur-md sticky top-0 z-50 shadow-lg shadow-black/20">
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-secondary">
              AnimeOasis
            </Link>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              <NavLink to="/" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-primary text-white' : 'text-textSecondary hover:bg-gray-700 hover:text-white'}`}>Home</NavLink>
              <NavLink to="/products" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-primary text-white' : 'text-textSecondary hover:bg-gray-700 hover:text-white'}`}>Products</NavLink>
              <NavLink to="/about" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-primary text-white' : 'text-textSecondary hover:bg-gray-700 hover:text-white'}`}>About</NavLink>
              <NavLink to="/contact" className={({ isActive }) => `px-3 py-2 rounded-md text-sm font-medium ${isActive ? 'bg-primary text-white' : 'text-textSecondary hover:bg-gray-700 hover:text-white'}`}>Contact</NavLink>
            </div>
          </div>
          <div className="flex items-center">
            <div className="flex-1 max-w-xs mr-4">
              <label htmlFor="search" className="sr-only">Search</label>
              <input type="search" name="search" id="search" placeholder="Search..." className="w-full bg-background border border-gray-600 rounded-md py-2 px-4 text-sm focus:ring-primary focus:border-primary" />
            </div>
            <CartIcon />
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
