
import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/mockData';
import { useCart } from '../context/CartContext';
import StarRating from '../components/StarRating';

const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [mainImage, setMainImage] = useState(product?.images[0]);

  if (!product) {
    return <div className="text-center text-2xl">Product not found.</div>;
  }
  
  const handleAddToCart = () => {
    addToCart(product, quantity);
  };


  return (
    <div className="bg-surface p-8 rounded-lg">
      <div className="grid md:grid-cols-2 gap-12">
        {/* Image Gallery */}
        <div>
          <img src={mainImage} alt={product.name} className="w-full h-auto max-h-[500px] object-contain rounded-lg shadow-lg mb-4" />
          <div className="flex space-x-2">
            {product.images.map((img, index) => (
              <img 
                key={index} 
                src={img} 
                alt={`${product.name} thumbnail ${index + 1}`} 
                className={`w-20 h-20 object-cover rounded-md cursor-pointer border-2 ${mainImage === img ? 'border-primary' : 'border-transparent'}`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
          <p className="text-lg text-textSecondary mb-4">{product.series}</p>
          <div className="mb-4">
            <StarRating rating={product.rating} />
          </div>
          <p className="text-4xl font-extrabold text-secondary mb-6">${product.price.toFixed(2)}</p>
          <p className="text-textSecondary mb-6 leading-relaxed">{product.description}</p>
          
          <p className={`font-bold mb-4 ${product.stock > 0 ? 'text-green-400' : 'text-red-400'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          {product.stock > 0 && (
            <div className="flex items-center space-x-4">
              <div className="flex items-center border border-gray-600 rounded-md">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-3 py-2">-</button>
                <span className="px-4 py-2">{quantity}</span>
                <button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} className="px-3 py-2">+</button>
              </div>
              <button onClick={handleAddToCart} className="flex-1 bg-primary text-white px-8 py-3 rounded-md font-semibold hover:bg-purple-700 transition-colors">
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
      
      {/* Reviews Section */}
      <div className="mt-12 pt-8 border-t border-gray-700">
        <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
        {product.reviews.length > 0 ? (
          <div className="space-y-6">
            {product.reviews.map(review => (
              <div key={review.id} className="bg-background p-4 rounded-lg">
                <div className="flex justify-between items-center">
                    <h3 className="font-semibold">{review.author}</h3>
                    <StarRating rating={review.rating} />
                </div>
                <p className="text-sm text-gray-400 mt-1">{review.date}</p>
                <p className="mt-3 text-textSecondary">{review.comment}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-textSecondary">No reviews yet for this product.</p>
        )}
      </div>
    </div>
  );
};

export default ProductDetailPage;
