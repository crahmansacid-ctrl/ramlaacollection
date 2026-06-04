import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const Login = () => {
  const [email, setEmail] = useState('');
  const { login } = useShop();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      login(email);
      const from = (location.state as any)?.from?.pathname || '/';
      navigate(from);
    }
  };

  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center bg-[#0F0F0F] px-4">
      <div className="max-w-md w-full bg-[#0A0A0A] p-8 rounded-xl border border-white/10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-black tracking-tighter uppercase text-white">Welcome Back</h2>
          <p className="text-white/50 mt-2 text-sm">Sign in to your Ramla Collection account.</p>
          <p className="text-[10px] uppercase tracking-widest text-white/30 mt-4">Hint: Use crahmansacid@gmail.com for Admin access.</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-xs font-bold uppercase tracking-widest text-white/60 mb-2">Email address</label>
            <input
              id="email"
              type="email"
              required
              className="mt-1 block w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />
          </div>
          <button
            type="submit"
            className="w-full flex justify-center py-4 px-4 font-black uppercase tracking-[0.2em] text-[10px] text-black bg-amber-500 hover:bg-white transition-colors"
          >
            Sign In / Register
          </button>
        </form>

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10" />
            </div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase tracking-widest">
              <span className="px-2 bg-[#0A0A0A] text-white/40">Or continue with</span>
            </div>
          </div>

          <div className="mt-6 text-center">
             <button
               onClick={() => { login('crahmansacid@gmail.com'); navigate(location.state?.from?.pathname || '/'); }}
               className="w-full inline-flex justify-center py-3 px-4 border border-white/10 bg-[#161616] text-[10px] font-bold uppercase tracking-widest text-white/60 hover:text-white hover:border-white/30 transition-colors"
             >
               Simulate Admin Login
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};
