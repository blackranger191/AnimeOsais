
import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/mockData';

const HomePage: React.FC = () => {
  const trendingProducts = products.slice(0, 4);

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-lg overflow-hidden h-96 flex items-center justify-center text-center p-4">
        <img src="https://picsum.photos/seed/anime-banner/1600/600" alt="Featured Anime Characters" className="absolute inset-0 w-full h-full object-cover z-0"/>
        <div className="absolute inset-0 bg-black/60 z-10"></div>
        <div className="relative z-20">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight">Discover Your Oasis</h1>
          <p className="mt-4 max-w-2xl text-lg text-textSecondary">The ultimate destination for premium anime figures, posters, and merchandise.</p>
          <Link to="/products" className="mt-8 inline-block bg-secondary text-white px-8 py-3 rounded-md text-lg font-semibold hover:bg-pink-600 transition-transform duration-300 hover:scale-105">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Trending Products Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Trending Products</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {trendingProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Categories Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-8">Shop by Category</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {categories.map(category => (
                <Link key={category} to={`/products?category=${category}`} className="relative h-60 rounded-lg overflow-hidden group">
                    <img src={`https://picsum.photos/seed/${category}/600/400`} alt={category} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"/>
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                        <h3 className="text-2xl font-bold text-white">{category}</h3>
                    </div>
                </Link>
            ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;
