import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/ProductCard';
import { ArrowRight } from 'lucide-react';

export const Home = () => {
  const { products } = useShop();
  const featured = products.filter(p => p.featured).slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <div className="relative w-full h-[70vh] bg-gradient-to-br from-[#1A1A1A] to-[#0F0F0F] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1556820509-06441584c0c5?w=1600&q=80" 
            alt="Sneaker Hero" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        </div>
        <div className="relative z-10 flex flex-col justify-center items-center text-center px-4 w-full">
          <div className="inline-block px-3 py-1 bg-amber-500 text-black text-[10px] font-bold tracking-widest uppercase mb-6">Summer 2026 Release</div>
          <h1 className="text-white text-5xl md:text-7xl font-black tracking-tighter uppercase max-w-4xl leading-tight">
            Step Into <br/> The Future
          </h1>
          <p className="mt-4 text-sm text-white/50 max-w-xl mx-auto leading-relaxed">
            Premium performance sneakers engineered to push boundaries and define culture.
          </p>
          <div className="mt-8 flex gap-4">
            <Link 
              to="/products" 
              className="bg-white text-black px-10 py-3.5 font-bold uppercase tracking-widest text-xs hover:bg-amber-500 transition-all inline-flex items-center"
            >
              Shop Collection <ArrowRight className="ml-2 w-4 h-4"/>
            </Link>
          </div>
        </div>
      </div>

      {/* Featured Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 bg-[#0C0C0C] border-t border-white/5 w-full">
        <div className="flex justify-between items-end mb-8">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white uppercase tracking-widest">Featured Releases</h2>
            <p className="mt-2 text-white/50 text-sm">The latest and greatest from Ramla Collection.</p>
          </div>
          <Link to="/products" className="text-sm font-bold text-white hover:text-amber-500 uppercase tracking-widest flex items-center">
            View All <ArrowRight className="ml-1 w-4 h-4"/>
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>

      {/* Brand Story */}
      <div className="bg-[#0A0A0A] border-t border-white/10 py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-block px-3 py-1 bg-white/5 border border-white/10 text-white/60 text-[10px] font-bold tracking-widest uppercase mb-6">Our Story</div>
              <h2 className="text-3xl font-black tracking-tight text-white mb-6 uppercase">Born from the streets.<br/>Built for excellence.</h2>
              <p className="text-white/60 mb-4 leading-relaxed text-sm">
                Ramla Collection started with a simple belief: footwear should never be a compromise between style and performance. Every pair we craft is meticulously designed to support your journey, whether you're breaking personal records or navigating the urban jungle.
              </p>
              <p className="text-white/60 leading-relaxed text-sm">
                We obsess over materials, cushioning, and fit. Our mission is to elevate your everyday movement with sneakers that look as good as they feel.
              </p>
            </div>
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 relative">
              <div className="absolute inset-0 bg-amber-500/10 z-10 mix-blend-overlay"></div>
              <img 
                src="https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80" 
                alt="Brand Story" 
                className="w-full h-full object-cover filter grayscale"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
