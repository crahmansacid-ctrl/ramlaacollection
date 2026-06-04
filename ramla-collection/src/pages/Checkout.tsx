import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export const Checkout = () => {
  const { cart, cartTotal, placeOrder, adminPaymentDetails } = useShop();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Kenya',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });
  
  const shippingCost = 500; // Flat KES shipping
  const finalTotal = cartTotal + shippingCost;
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Process payment & order here (mocking)
    setTimeout(async () => {
      const success = await placeOrder(formData);
      setIsSubmitting(false);
      if (success) {
        alert("Order Successful! Confirmation email sent. Google Sheet updated.");
        navigate('/profile');
      } else {
        alert("Error placing order.");
      }
    }, 1500);
  };

  return (
    <div className="bg-[#0F0F0F] min-h-screen pt-12 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          <div className="bg-[#0A0A0A] p-8 rounded-xl border border-white/10">
            <h2 className="text-2xl font-black tracking-tighter uppercase text-white mb-8">Checkout</h2>
            
            <div className="space-y-6">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-4">Contact Information</h3>
                <input required type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email Address" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
              </div>
              
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-4 mt-8">Shipping Address</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="First Name" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
                  <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Last Name" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
                </div>
                <input required type="text" name="address" value={formData.address} onChange={handleChange} placeholder="Address" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500 mb-4" />
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <input required type="text" name="city" value={formData.city} onChange={handleChange} placeholder="City" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500 col-span-2" />
                  <input required type="text" name="postalCode" value={formData.postalCode} onChange={handleChange} placeholder="Postal Code" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
                </div>
                <select name="country" value={formData.country} onChange={handleChange} className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500">
                  <option value="Kenya">Kenya</option>
                  <option value="Uganda">Uganda</option>
                  <option value="Tanzania">Tanzania</option>
                </select>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-4 mt-8">Payment Instruction</h3>
                <div className="bg-[#161616] p-4 border border-amber-500/30 rounded-lg mb-6">
                  <p className="text-sm text-white mb-2 font-bold">{adminPaymentDetails.cardName}</p>
                  <p className="text-lg text-amber-500 font-bold tracking-widest mb-4">{adminPaymentDetails.cardNumber}</p>
                  <p className="text-[10px] text-white/60 uppercase tracking-widest leading-relaxed">
                    {adminPaymentDetails.instructions}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-white/60 mb-4">Confirm Payment Sent From</h3>
                <div className="grid grid-cols-2 gap-4">
                  <input type="text" placeholder="Your Card MM/YY (Optional)" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
                  <input type="text" placeholder="Your Card CVC (Optional)" className="w-full bg-[#161616] border border-white/10 rounded-lg p-3 text-sm text-white focus:outline-none focus:border-amber-500" />
                </div>
              </div>

            </div>
          </div>

          <div>
            <div className="bg-[#0A0A0A] p-8 rounded-xl border border-white/10 sticky top-24">
              <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 mb-6">Order Summary</h2>
              
              <div className="divide-y divide-white/10">
                {cart.map((item) => (
                  <div key={item.cartItemId} className="py-4 flex flex-row items-center">
                    <div className="relative">
                      <img src={item.image} alt={item.name} className="h-16 w-16 rounded-md object-cover border border-white/10 bg-[#161616] mix-blend-overlay opacity-80 mix-blend-normal" />
                      <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-amber-500 text-[10px] font-bold text-black">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="ml-4 flex-1">
                      <h4 className="text-sm font-bold text-white">{item.name}</h4>
                      <p className="text-[10px] text-white/40">Size: {item.selectedSize} | {item.selectedColor}</p>
                    </div>
                    <p className="text-sm font-bold text-white">KES {(item.price * item.quantity).toLocaleString()}</p>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-6 mt-6 space-y-4">
                <div className="flex justify-between text-sm text-white/60 font-medium">
                  <p>Subtotal</p>
                  <p className="text-white">KES {cartTotal.toLocaleString()}</p>
                </div>
                <div className="flex justify-between text-sm text-white/60 font-medium">
                  <p>Shipping</p>
                  <p className="text-white">KES {shippingCost.toLocaleString()}</p>
                </div>
                <div className="flex justify-between text-lg font-black text-white pt-4">
                  <p>TOTAL</p>
                  <p className="text-amber-500">KES {finalTotal.toLocaleString()}</p>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`mt-8 w-full py-4 font-black uppercase tracking-[0.2em] text-[10px] transition-colors ${isSubmitting ? 'bg-[#161616] text-white/30 border border-white/5 cursor-not-allowed' : 'bg-amber-500 text-black hover:bg-white'}`}
              >
                {isSubmitting ? 'Processing...' : `Pay KES ${finalTotal.toLocaleString()}`}
              </button>
            </div>
          </div>
          
        </form>
      </div>
    </div>
  );
};
