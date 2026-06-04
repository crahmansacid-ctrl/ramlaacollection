import React from 'react';
import { Navigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { Package, MapPin, Edit } from 'lucide-react';

export const Profile = () => {
  const { user, orders } = useShop();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  const userOrders = orders.filter(o => o.customerEmail === user.email);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase">My Account</h1>
          <p className="text-white/50 mt-1">Welcome back, {user.name}</p>
        </div>
        <button className="text-xs font-bold uppercase tracking-widest text-white/60 border border-white/10 px-4 py-2 rounded-md hover:bg-white/5 hover:text-white flex items-center transition-colors">
           <Edit className="w-4 h-4 mr-2"/> Edit Profile
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2">
          <h2 className="text-xl font-black uppercase tracking-widest text-white mb-6 flex items-center">
             <Package className="mr-2" /> Order History
          </h2>
          {userOrders.length === 0 ? (
            <div className="bg-[#161616] border border-white/10 rounded-xl p-8 text-center text-white/50 text-sm">
              You haven't placed any orders yet.
            </div>
          ) : (
            <div className="space-y-6">
              {userOrders.map(order => (
                <div key={order.id} className="bg-[#161616] border border-white/10 rounded-xl overflow-hidden">
                  <div className="bg-[#0A0A0A] px-6 py-4 border-b border-white/10 flex flex-wrap justify-between items-center gap-4">
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Order Placed</p>
                      <p className="text-xs text-white font-bold">{new Date(order.date).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Total</p>
                      <p className="text-xs text-amber-500 font-bold">KES {order.total.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-[10px] text-white/40 uppercase font-bold tracking-widest mb-1">Order #</p>
                      <p className="text-xs text-white font-bold">{order.id}</p>
                    </div>
                    <div>
                      <span className="inline-flex items-center px-3 py-1 text-[9px] font-bold uppercase tracking-widest bg-amber-500/10 text-amber-500 border border-amber-500/20">
                        {order.status}
                      </span>
                    </div>
                  </div>
                  <div className="p-6">
                    <ul className="divide-y divide-white/5">
                      {order.items.map((item, idx) => (
                        <li key={idx} className="py-4 flex">
                          <img src={item.image} alt={item.name} className="h-16 w-16 rounded-md object-cover border border-white/10 opacity-80" />
                          <div className="ml-4">
                            <p className="text-sm font-bold text-white">{item.name}</p>
                            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Size: {item.selectedSize} | {item.selectedColor}</p>
                            <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest mt-1">Qty: {item.quantity}</p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="text-xl font-black uppercase tracking-widest text-white mb-6 flex items-center">
             <MapPin className="mr-2" /> Default Address
          </h2>
          <div className="bg-[#161616] border border-white/10 rounded-xl p-6">
             <p className="font-bold text-white mb-2">{user.name}</p>
             <p className="text-sm text-white/50 leading-relaxed">
               123 Sneaker Avenue<br/>
               Nairobi, 00100<br/>
               Kenya<br/><br/>
               {user.email}
             </p>
             <button className="mt-6 text-xs font-bold uppercase tracking-widest text-amber-500 hover:text-amber-400 transition-colors">Edit Address</button>
          </div>
        </div>
      </div>
    </div>
  );
};
