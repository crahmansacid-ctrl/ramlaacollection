import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  return (
    <footer className="bg-[#0A0A0A] border-t border-white/10 py-12 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-black tracking-tighter text-white mb-4 inline-block">RAMLA<span className="text-amber-500">.</span></span>
            <p className="text-white/40 text-sm max-w-sm mt-4">
              Premium sneakers designed for performance and style. Step up your game with Ramla Collection.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-white/50">
              <li><Link to="/products?category=Running" className="hover:text-white transition-colors">Running</Link></li>
              <li><Link to="/products?category=Casual" className="hover:text-white transition-colors">Streetwear</Link></li>
              <li><Link to="/products?category=High-Top" className="hover:text-white transition-colors">High-Tops</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-white/50">
              <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shipping & Returns</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQ</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-white/10 text-sm text-white/30 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Ramla Collection. All rights reserved.</p>
          <div className="mt-4 md:mt-0 flex space-x-4">
            <a href="#" className="hover:text-white/60">Privacy Policy</a>
            <a href="#" className="hover:text-white/60">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
