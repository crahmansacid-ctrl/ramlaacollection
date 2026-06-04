import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';

export const Products = () => {
  const { products } = useShop();
  const [filter, setFilter] = useState('All');
  const [sort, setSort] = useState('newest');

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  let filteredProducts = filter === 'All' ? products : products.filter(p => p.category === filter);
  
  if (sort === 'price-low') filteredProducts.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') filteredProducts.sort((a, b) => b.price - a.price);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold tracking-tight text-white mb-8">All Sneakers</h1>
      
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 space-y-4 sm:space-y-0">
        <div className="flex space-x-2 overflow-x-auto pb-2 sm:pb-0 w-full sm:w-auto">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-wider rounded-full transition-colors ${filter === cat ? 'bg-white text-black' : 'bg-white/5 text-white/50 hover:bg-white/10 hover:text-white border border-white/10'}`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <label className="text-xs font-bold uppercase tracking-widest text-white/40 whitespace-nowrap">Sort by:</label>
          <select 
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="w-full sm:w-auto bg-[#161616] border border-white/10 text-white text-xs font-bold uppercase tracking-widest rounded-lg focus:ring-amber-500 focus:border-amber-500 p-2.5 outline-none"
          >
            <option value="newest">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-10">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
        {filteredProducts.length === 0 && (
          <div className="col-span-full text-center py-20 text-gray-500">
            No products found matching your criteria.
          </div>
        )}
      </div>
    </div>
  );
};
