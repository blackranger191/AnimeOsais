
import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useCart } from '../context/CartContext';
import StarRating from './StarRating';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product, 1);
  };

  return (
    <div className="bg-surface rounded-lg overflow-hidden shadow-lg hover:shadow-primary/50 transition-shadow duration-300 flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <img className="w-full h-64 object-cover" src={product.images[0]} alt={product.name} />
      </Link>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-textPrimary truncate">{product.name}</h3>
        <p className="text-sm text-textSecondary mt-1">{product.series}</p>
        <div className="mt-2">
          <StarRating rating={product.rating} />
        </div>
        <div className="mt-4 flex justify-between items-center flex-grow items-end">
          <p className="text-xl font-bold text-secondary">${product.price.toFixed(2)}</p>
          <button 
            onClick={handleAddToCart}
            className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-purple-700 transition-colors duration-300">
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
