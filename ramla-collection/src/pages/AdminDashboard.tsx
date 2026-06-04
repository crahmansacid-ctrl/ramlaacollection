import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useShop, Product } from '../context/ShopContext';
import { Package, Users, DollarSign, LayoutList, RefreshCcw, Edit2, X, Plus } from 'lucide-react';

export const AdminDashboard = () => {
  const { user, products, orders, updateProductStock, updateProduct, addProduct, adminPaymentDetails, updateAdminPaymentDetails } = useShop();
  const [activeTab, setActiveTab] = useState('orders');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isAddingProduct, setIsAddingProduct] = useState(false);
  const [newProductImage, setNewProductImage] = useState<string>('');

  if (!user?.isAdmin) {
    return <Navigate to="/" replace />;
  }

  const totalSales = orders.reduce((sum, o) => sum + o.total, 0);

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase">Admin Dashboard</h1>
          <p className="text-white/50 mt-1">Hello, crahmansacid@gmail.com</p>
        </div>
        
        <div className="flex space-x-2">
          {['orders', 'inventory', 'reports', 'settings'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 text-xs font-bold uppercase tracking-widest transition-colors ${activeTab === tab ? 'bg-amber-500 text-black' : 'bg-[#161616] text-white/60 hover:text-white border border-white/10 hover:border-white/30'}`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
        <div className="bg-[#161616] p-6 rounded-xl border border-white/10">
          <div className="flex items-center text-white/50 text-xs font-bold uppercase tracking-widest mb-4"><DollarSign className="w-4 h-4 mr-2" /> Total Sales</div>
          <p className="text-2xl font-black text-amber-500">KES {totalSales.toLocaleString()}</p>
        </div>
        <div className="bg-[#161616] p-6 rounded-xl border border-white/10">
          <div className="flex items-center text-white/50 text-xs font-bold uppercase tracking-widest mb-4"><Package className="w-4 h-4 mr-2" /> Orders</div>
          <p className="text-2xl font-black text-white">{orders.length}</p>
        </div>
        <div className="bg-[#161616] p-6 rounded-xl border border-white/10">
          <div className="flex items-center text-white/50 text-xs font-bold uppercase tracking-widest mb-4"><LayoutList className="w-4 h-4 mr-2" /> Products</div>
          <p className="text-2xl font-black text-white">{products.length}</p>
        </div>
        <div className="bg-[#161616] p-6 rounded-xl border border-white/10">
          <div className="flex items-center text-white/50 text-xs font-bold uppercase tracking-widest mb-4"><Users className="w-4 h-4 mr-2" /> Customers</div>
          <p className="text-2xl font-black text-white">{new Set(orders.map(o => o.customerEmail)).size}</p>
        </div>
      </div>

      {activeTab === 'orders' && (
        <div className="bg-[#161616] border border-white/10 rounded-xl overflow-hidden text-sm">
          <div className="bg-[#0A0A0A] px-6 py-4 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-bold text-white uppercase tracking-widest text-xs">Recent Orders</h3>
            <button 
              onClick={() => {
                const csvContent = "data:text/csv;charset=utf-8," 
                  + "Order ID,Date,Customer Name,Customer Email,Total\n"
                  + orders.map(o => `${o.id},${new Date(o.date).toLocaleString()},"${o.customerName}",${o.customerEmail},${o.total}`).join("\n");
                const encodedUri = encodeURI(csvContent);
                const link = document.createElement("a");
                link.setAttribute("href", encodedUri);
                link.setAttribute("download", "orders.csv");
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
              }}
              className="px-4 py-2 bg-white/5 border border-white/10 text-white text-[10px] uppercase font-bold tracking-widest hover:bg-white/10 transition-colors"
            >
              Export CSV
            </button>
          </div>
          {orders.length === 0 ? (
            <div className="p-8 text-center text-white/50">No orders placed yet.</div>
          ) : (
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 bg-[#0A0A0A]">
                  <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Order ID</th>
                  <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Date</th>
                  <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Customer</th>
                  <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Total</th>
                  <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {orders.map((o) => (
                  <tr key={o.id} className="hover:bg-white/5 transition-colors">
                    <td className="p-4 font-bold text-white">{o.id}</td>
                    <td className="p-4 text-white/60">{new Date(o.date).toLocaleString()}</td>
                    <td className="p-4 text-white">{o.customerName} <br/><span className="text-[10px] text-white/40">{o.customerEmail}</span></td>
                    <td className="p-4 font-bold text-amber-500">KES {o.total.toLocaleString()}</td>
                    <td className="p-4"><span className="px-2 py-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 uppercase tracking-widest text-[9px] font-bold">{o.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}

      {activeTab === 'inventory' && (
        <div className="bg-[#161616] border border-white/10 rounded-xl overflow-hidden text-sm">
          <div className="bg-[#0A0A0A] px-6 py-4 border-b border-white/10 flex justify-between items-center">
            <h3 className="font-bold text-white uppercase tracking-widest text-xs">Product Inventory</h3>
            <button 
              onClick={() => {
                setNewProductImage('');
                setIsAddingProduct(true);
              }}
              className="px-4 py-2 bg-amber-500 text-black text-[10px] uppercase font-bold tracking-widest hover:bg-white transition-colors flex items-center"
            >
              <Plus className="w-3 h-3 mr-1" /> Add Product
            </button>
          </div>
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-[#0A0A0A]">
                <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Product</th>
                <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Price</th>
                <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Stock Lv.</th>
                <th className="p-4 font-bold text-white/40 text-[10px] uppercase tracking-widest">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {products.map((p) => (
                <tr key={p.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4 flex items-center">
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded object-cover mr-3 border border-white/10 opacity-80" />
                    <div>
                      <p className="font-bold text-white">{p.name}</p>
                      <p className="text-[10px] text-white/40 font-bold uppercase tracking-widest">{p.id}</p>
                    </div>
                  </td>
                  <td className="p-4 text-white font-bold">KES {p.price.toLocaleString()}</td>
                  <td className="p-4">
                    <span className={`font-bold ${p.stock < 10 ? 'text-red-500' : 'text-amber-500'}`}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="p-4 flex gap-4">
                    <button 
                      onClick={() => {
                        const amt = prompt('Enter new stock quantity for ' + p.name, String(p.stock));
                        if(amt && !isNaN(Number(amt))) {
                          updateProductStock(p.id, Number(amt));
                        }
                      }}
                      className="text-white/60 hover:text-amber-500 font-bold uppercase tracking-widest text-[9px] flex items-center transition-colors"
                    >
                      <RefreshCcw className="w-3 h-3 mr-1" /> Update Stock
                    </button>
                    <button 
                      onClick={() => setEditingProduct(p)}
                      className="text-white/60 hover:text-amber-500 font-bold uppercase tracking-widest text-[9px] flex items-center transition-colors"
                    >
                      <Edit2 className="w-3 h-3 mr-1" /> Edit Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'reports' && (
        <div className="bg-[#161616] border border-white/10 rounded-xl p-8 text-center">
          <DollarSign className="w-12 h-12 text-white/20 mx-auto mb-4" />
          <h3 className="text-xl font-black text-white uppercase tracking-widest">Sales Reports</h3>
          <p className="text-white/50 mt-2 max-w-md mx-auto text-sm">
             I was unable to synchronize with Google Sheets due to a system configuration error. You can use the "Export CSV" feature in the Orders tab to download your data manually.
          </p>
        </div>
      )}

      {activeTab === 'settings' && (
        <div className="bg-[#161616] border border-white/10 rounded-xl p-8">
           <h3 className="font-bold text-white uppercase tracking-widest text-xs mb-6">Payment Settings (Mastercard)</h3>
           <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              updateAdminPaymentDetails({
                cardName: formData.get('cardName') as string,
                cardNumber: formData.get('cardNumber') as string,
                instructions: formData.get('instructions') as string,
              });
              alert('Payment details updated');
           }} className="space-y-4 max-w-lg">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Card Holder Name</label>
                <input required defaultValue={adminPaymentDetails.cardName} name="cardName" className="w-full bg-[#0A0A0A] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">MasterCard Number</label>
                <input required defaultValue={adminPaymentDetails.cardNumber} name="cardNumber" className="w-full bg-[#0A0A0A] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Payment Instructions displayed to user</label>
                <textarea required defaultValue={adminPaymentDetails.instructions} name="instructions" rows={3} className="w-full bg-[#0A0A0A] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500"></textarea>
              </div>

              <div className="pt-4">
                <button type="submit" className="px-6 py-3 bg-amber-500 text-black text-[10px] uppercase tracking-widest font-black hover:bg-white transition-colors rounded">Save Payment Details</button>
              </div>
           </form>
        </div>
      )}

    </div>
      {editingProduct && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-[#0A0A0A] border border-white/10 p-6 rounded-xl w-full max-w-lg">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black uppercase text-white tracking-widest">Edit Product</h3>
              <button onClick={() => setEditingProduct(null)} className="text-white/50 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              updateProduct(editingProduct.id, {
                name: formData.get('name') as string,
                image: editingProduct.image,
                description: formData.get('description') as string,
                price: Number(formData.get('price')),
              });
              setEditingProduct(null);
            }} className="space-y-4">
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Name</label>
                <input required defaultValue={editingProduct.name} name="name" className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Image (Upload from Gallery)</label>
                <input type="file" accept="image/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setEditingProduct(prev => prev ? { ...prev, image: reader.result as string } : null);
                    };
                    reader.readAsDataURL(file);
                  }
                }} className="w-full bg-[#161616] border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-amber-500" />
                {editingProduct.image && (
                  <div className="mt-2 text-[10px] text-amber-500 font-bold uppercase tracking-widest">Image Loaded</div>
                )}
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Price (KES)</label>
                <input required type="number" defaultValue={editingProduct.price} name="price" className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Description</label>
                <textarea required defaultValue={editingProduct.description} name="description" rows={3} className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500"></textarea>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setEditingProduct(null)} className="px-4 py-2 text-[10px] uppercase tracking-widest font-bold text-white/60 hover:text-white transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-amber-500 text-black text-[10px] uppercase tracking-widest font-black hover:bg-white transition-colors">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {isAddingProduct && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-[#0A0A0A] border border-white/10 p-6 rounded-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-black uppercase text-white tracking-widest">Add New Product</h3>
              <button onClick={() => setIsAddingProduct(false)} className="text-white/50 hover:text-white transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addProduct({
                name: formData.get('name') as string,
                image: newProductImage || 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80',
                description: formData.get('description') as string,
                price: Number(formData.get('price')),
                category: formData.get('category') as string,
                stock: Number(formData.get('stock')),
                sizes: [40, 41, 42, 43, 44, 45],
                colors: ['Default'],
              });
              setIsAddingProduct(false);
            }} className="space-y-4">
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Name</label>
                <input required name="name" className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Image (Upload from Gallery)</label>
                <input type="file" required accept="image/*" onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      setNewProductImage(reader.result as string);
                    };
                    reader.readAsDataURL(file);
                  }
                }} className="w-full bg-[#161616] border border-white/10 rounded p-2 text-sm text-white focus:outline-none focus:border-amber-500" />
                {newProductImage && (
                  <div className="mt-2 text-[10px] text-amber-500 font-bold uppercase tracking-widest">Image Loaded</div>
                )}
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Price (KES)</label>
                  <input required type="number" name="price" className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Initial Stock</label>
                  <input required type="number" name="stock" defaultValue={10} className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Category</label>
                <select required name="category" className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500">
                  <option value="Running">Running</option>
                  <option value="Casual">Casual</option>
                  <option value="High-Top">High-Top</option>
                  <option value="Basketball">Basketball</option>
                  <option value="Custom">Custom</option>
                </select>
              </div>
              
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-widest text-white/50 mb-2">Description</label>
                <textarea required name="description" rows={3} className="w-full bg-[#161616] border border-white/10 rounded p-3 text-sm text-white focus:outline-none focus:border-amber-500"></textarea>
              </div>

              <div className="pt-4 flex justify-end gap-3">
                <button type="button" onClick={() => setIsAddingProduct(false)} className="px-4 py-2 text-[10px] uppercase tracking-widest font-bold text-white/60 hover:text-white transition-colors">Cancel</button>
                <button type="submit" className="px-6 py-2 bg-amber-500 text-black text-[10px] uppercase tracking-widest font-black hover:bg-white transition-colors">Add Product</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
