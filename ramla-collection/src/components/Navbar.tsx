import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Package, ShieldCheck } from 'lucide-react';
import { useShop } from '../context/ShopContext';

export const Navbar = () => {
  const { cart, user, logout } = useShop();
  const navigate = useNavigate();
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 w-full backdrop-blur-lg bg-[#0A0A0A]/80 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-black tracking-tighter text-white">RAMLA<span className="text-amber-500">.</span></span>
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-sm font-medium text-white/60 hover:text-white">Home</Link>
            <Link to="/products" className="text-sm font-medium text-white/60 hover:text-white">Shop All</Link>
          </div>

          <div className="flex items-center space-x-5">
            {user ? (
              <div className="flex items-center space-x-4">
                {user.isAdmin && (
                  <Link to="/admin" className="text-sm font-medium flex items-center text-amber-500 hover:text-amber-400">
                    <ShieldCheck className="w-5 h-5 mr-1" />
                    Admin
                  </Link>
                )}
                <Link to="/profile" className="text-white/60 hover:text-white">
                  <User className="w-5 h-5" />
                </Link>
                <button onClick={() => { logout(); navigate('/'); }} className="text-white/60 hover:text-white">
                  <LogOut className="w-5 h-5" />
                </button>
              </div>
            ) : (
              <button onClick={() => navigate('/login')} className="text-sm font-medium text-white/60 hover:text-white">
                Sign In
              </button>
            )}
            
            <Link to="/cart" className="relative text-white/60 hover:text-white">
              <ShoppingBag className="w-6 h-6" />
              {cartItemCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-black">
                  {cartItemCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};
