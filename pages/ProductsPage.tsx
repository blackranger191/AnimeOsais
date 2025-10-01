
import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories, series } from '../data/mockData';

const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'All');
  const [selectedSeries, setSelectedSeries] = useState('All');
  const [priceRange, setPriceRange] = useState(300);

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) || product.series.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSeries = selectedSeries === 'All' || product.series === selectedSeries;
      const matchesPrice = product.price <= priceRange;
      return matchesSearch && matchesCategory && matchesSeries && matchesPrice;
    });
  }, [searchTerm, selectedCategory, selectedSeries, priceRange]);

  return (
    <div className="flex flex-col md:flex-row gap-8">
      {/* Filters Sidebar */}
      <aside className="w-full md:w-1/4 lg:w-1/5 bg-surface p-6 rounded-lg self-start">
        <h2 className="text-xl font-bold mb-6">Filters</h2>
        <div className="space-y-6">
          <div>
            <label htmlFor="search-product" className="block text-sm font-medium text-textSecondary mb-2">Search</label>
            <input 
              type="text" 
              id="search-product"
              placeholder="Gojo, One Piece..."
              className="w-full bg-background border border-gray-600 rounded-md py-2 px-3 text-sm focus:ring-primary focus:border-primary"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-textSecondary mb-2">Category</label>
            <select id="category" className="w-full bg-background border border-gray-600 rounded-md py-2 px-3 text-sm focus:ring-primary focus:border-primary" value={selectedCategory} onChange={e => setSelectedCategory(e.target.value)}>
              <option>All</option>
              {categories.map(cat => <option key={cat}>{cat}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="series" className="block text-sm font-medium text-textSecondary mb-2">Anime Series</label>
            <select id="series" className="w-full bg-background border border-gray-600 rounded-md py-2 px-3 text-sm focus:ring-primary focus:border-primary" value={selectedSeries} onChange={e => setSelectedSeries(e.target.value)}>
              <option>All</option>
              {series.map(s => <option key={s}>{s}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-textSecondary mb-2">Max Price: <span className="font-bold text-secondary">${priceRange}</span></label>
            <input 
              type="range"
              id="price"
              min="0"
              max="300"
              step="10"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>
      </aside>

      {/* Product Grid */}
      <main className="w-full md:w-3/4 lg:w-4/5">
        <h1 className="text-3xl font-bold mb-6">Our Products</h1>
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-surface rounded-lg">
            <h3 className="text-2xl font-semibold">No Products Found</h3>
            <p className="text-textSecondary mt-2">Try adjusting your filters!</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default ProductsPage;
