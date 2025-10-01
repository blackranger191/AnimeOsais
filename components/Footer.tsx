
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-surface shadow-inner mt-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-secondary">AnimeOasis</h3>
            <p className="mt-2 text-sm text-textSecondary">Your one-stop shop for authentic anime merchandise.</p>
          </div>
          <div>
            <h4 className="font-semibold text-textPrimary">Quick Links</h4>
            <ul className="mt-2 space-y-2">
              <li><Link to="/about" className="text-textSecondary hover:text-primary">About Us</Link></li>
              <li><Link to="/contact" className="text-textSecondary hover:text-primary">Contact Us</Link></li>
              <li><Link to="/products" className="text-textSecondary hover:text-primary">Products</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-textPrimary">Customer Service</h4>
            <ul className="mt-2 space-y-2">
              <li className="text-textSecondary">FAQ</li>
              <li className="text-textSecondary">Shipping & Returns</li>
              <li className="text-textSecondary">Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-textPrimary">Follow Us</h4>
            {/* Social Icons would go here */}
            <p className="mt-2 text-sm text-textSecondary">Stay connected for new arrivals and offers!</p>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-700 pt-4 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} AnimeOasis. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
