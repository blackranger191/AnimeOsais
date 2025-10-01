
import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';

const CheckoutPage: React.FC = () => {
  const { cartItems, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  
  if (cartItems.length === 0) {
      setTimeout(() => navigate('/'), 100);
      return null;
  }

  const taxes = totalPrice * 0.05;
  const finalTotal = totalPrice + taxes;

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would trigger the payment gateway and save the order.
    alert('Thank you for your order! Your items will be shipped soon.');
    clearCart();
    navigate('/');
  };

  return (
    <div className="grid lg:grid-cols-2 gap-12">
      {/* Checkout Form */}
      <div>
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        <form onSubmit={handlePlaceOrder} className="space-y-6">
          <div className="bg-surface p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Shipping Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input type="text" placeholder="First Name" required className="bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
              <input type="text" placeholder="Last Name" required className="bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
              <input type="email" placeholder="Email Address" required className="sm:col-span-2 bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
              <input type="text" placeholder="Address" required className="sm:col-span-2 bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
              <input type="text" placeholder="City" required className="bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
              <input type="text" placeholder="Postal Code" required className="bg-background border border-gray-600 rounded-md py-2 px-3 focus:ring-primary focus:border-primary" />
            </div>
          </div>
          
          <div className="bg-surface p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-4">Payment Method</h2>
            <div className="space-y-3">
              <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${paymentMethod === 'razorpay' ? 'border-primary bg-primary/10' : 'border-gray-600'}`}>
                <input type="radio" name="payment" value="razorpay" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} className="h-4 w-4 text-primary focus:ring-primary" />
                <span className="ml-3 font-medium">Razorpay (UPI, Card, Netbanking)</span>
              </label>
              <label className={`flex items-center p-4 border rounded-lg cursor-pointer ${paymentMethod === 'cod' ? 'border-primary bg-primary/10' : 'border-gray-600'}`}>
                <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} className="h-4 w-4 text-primary focus:ring-primary" />
                <span className="ml-3 font-medium">Cash on Delivery</span>
              </label>
            </div>
          </div>

          <button type="submit" className="w-full bg-secondary text-white px-6 py-4 rounded-md font-semibold text-lg hover:bg-pink-600">
            Place Order
          </button>
        </form>
      </div>

      {/* Order Summary */}
      <div className="bg-surface p-6 rounded-lg self-start">
        <h2 className="text-xl font-bold mb-4">Your Order</h2>
        <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
          {cartItems.map(item => (
            <div key={item.id} className="flex justify-between items-center">
              <div className="flex items-center">
                <img src={item.images[0]} alt={item.name} className="w-12 h-12 object-cover rounded-md mr-3" />
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-textSecondary">Qty: {item.quantity}</p>
                </div>
              </div>
              <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-gray-700 space-y-2">
            <div className="flex justify-between">
                <span className="text-textSecondary">Subtotal</span>
                <span>${totalPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
                <span className="text-textSecondary">Taxes</span>
                <span>${taxes.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold mt-2">
                <span>Total</span>
                <span>${finalTotal.toFixed(2)}</span>
            </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
