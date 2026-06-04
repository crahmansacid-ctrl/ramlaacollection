import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Trash2, Plus, Minus, ArrowRight } from 'lucide-react';

export const Cart = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useShop();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-white mb-4">Your cart is empty</h2>
        <p className="text-white/50 mb-8">Looks like you haven't added anything yet.</p>
        <Link to="/products" className="bg-white text-black px-10 py-3.5 font-bold uppercase tracking-widest text-xs hover:bg-amber-500 transition-all">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-black tracking-tighter uppercase text-white mb-10">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          {cart.map((item) => (
            <div key={item.cartItemId} className="flex flex-col sm:flex-row py-6 border-b border-white/10">
              <div className="h-24 w-24 sm:h-32 sm:w-32 flex-shrink-0 overflow-hidden rounded-md bg-[#161616]">
                <img src={item.image} alt={item.name} className="h-full w-full object-cover object-center mix-blend-overlay opacity-80 mix-blend-normal" />
              </div>
              
              <div className="mt-4 sm:mt-0 sm:ml-6 flex flex-1 flex-col">
                <div className="flex justify-between text-base font-bold text-white">
                  <h3><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                  <p className="ml-4 whitespace-nowrap text-amber-500">KES {item.price.toLocaleString()}</p>
                </div>
                <p className="mt-1 text-sm text-white/40">Size {item.selectedSize} | {item.selectedColor}</p>
                
                <div className="flex flex-1 items-end justify-between text-sm mt-4">
                  <div className="flex items-center border border-white/10 rounded-md bg-[#0F0F0F]">
                    <button onClick={() => updateQuantity(item.cartItemId, -1)} className="p-2 hover:bg-white/5 transition-colors">
                      <Minus className="w-4 h-4 text-white/60"/>
                    </button>
                    <span className="px-4 font-bold text-white">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.cartItemId, 1)} className="p-2 hover:bg-white/5 transition-colors">
                      <Plus className="w-4 h-4 text-white/60"/>
                    </button>
                  </div>

                  <div className="flex">
                    <button type="button" onClick={() => removeFromCart(item.cartItemId)} className="font-bold text-[10px] uppercase tracking-widest text-white/40 hover:text-red-500 flex items-center transition-colors">
                      <Trash2 className="w-4 h-4 mr-1" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-[#0A0A0A] border border-white/10 p-8 h-fit">
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-6">Order Summary</h2>
          <div className="flex justify-between text-sm text-white/60 mb-4 font-medium">
            <p>Subtotal</p>
            <p className="text-white">KES {cartTotal.toLocaleString()}</p>
          </div>
          <div className="flex justify-between text-sm text-white/60 mb-4 font-medium">
            <p>Shipping</p>
            <p className="text-amber-500 uppercase font-bold tracking-wider text-[10px]">Calculated at checkout</p>
          </div>
          <div className="border-t border-white/10 pt-6 mb-8 flex justify-between text-lg font-black text-white">
            <p>TOTAL</p>
            <p className="text-amber-500">KES {cartTotal.toLocaleString()}</p>
          </div>
          <button 
            onClick={() => navigate('/checkout')}
            className="w-full bg-amber-500 text-black py-4 font-black uppercase tracking-[0.2em] text-[10px] hover:bg-white transition-colors flex justify-center items-center"
          >
            Complete Checkout <ArrowRight className="ml-2 w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
