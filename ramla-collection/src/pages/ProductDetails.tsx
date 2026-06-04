import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ArrowLeft, Car } from 'lucide-react';

export const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useShop();
  
  const product = products.find(p => p.id === id);
  
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);
  
  if (!product) return <div className="text-center py-20 text-xl font-bold">Product not found</div>;
  
  const isOutOfStock = product.stock === 0;

  const handleAddToCart = () => {
    if (!selectedSize || !selectedColor) {
      alert("Please select a size and color");
      return;
    }
    addToCart(product, selectedSize, selectedColor, 1);
    navigate('/cart');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <button onClick={() => navigate(-1)} className="flex items-center text-sm font-bold uppercase tracking-widest text-white/40 hover:text-white mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4 mr-2" /> Back
      </button>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square bg-[#161616] rounded-2xl overflow-hidden relative border border-white/5 p-8 flex items-center justify-center">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-lg" />
          {isOutOfStock && (
            <div className="absolute top-4 right-4 bg-white text-black text-[10px] font-bold px-2 py-1 uppercase rounded-sm cursor-default tracking-widest">
              Sold Out
            </div>
          )}
        </div>

        <div className="flex flex-col justify-center">
          <div className="inline-block px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold tracking-widest uppercase mb-4 self-start">{product.category}</div>
          <h1 className="text-4xl font-black text-white tracking-tighter uppercase">{product.name}</h1>
          <p className="text-2xl font-bold text-amber-500 mt-2">KES {product.price.toLocaleString()}</p>
          <p className="text-white/50 mt-6 leading-relaxed text-sm">{product.description}</p>
          
          <div className="mt-8">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white/40 mb-3">Color</h3>
            <div className="flex space-x-3">
              {product.colors.map(color => (
                <button 
                  key={color} 
                  onClick={() => setSelectedColor(color)}
                  className={`px-6 py-2.5 border text-xs font-bold uppercase tracking-widest transition-colors ${selectedColor === color ? 'border-amber-500 text-amber-500 bg-amber-500/10' : 'border-white/10 text-white/60 hover:border-white/30 hover:text-white'}`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8">
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-xs font-bold uppercase tracking-widest text-white/40">Size</h3>
              <button className="text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white transition-colors">Size Guide</button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3.5 text-xs font-bold uppercase tracking-widest transition-colors ${selectedSize === size ? 'border-amber-500 border text-amber-500 bg-amber-500/10' : 'border border-white/10 text-white/60 hover:border-white/30 hover:text-white'}`}
                >
                  EU {size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-10 flex gap-4">
            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock}
              className={`flex-1 py-4 font-bold uppercase tracking-widest text-xs transition-all ${
                isOutOfStock ? 'bg-[#161616] text-white/30 border border-white/5 cursor-not-allowed' : 'bg-amber-500 text-black hover:bg-white'
              }`}
            >
              {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
            </button>
          </div>
          
          <div className="mt-8 border-t border-white/10 pt-6">
            <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-widest text-white/40">
               <span>Stock Status:</span> 
               <span className={product.stock > 0 ? "text-amber-500" : "text-white/30"}>
                 {product.stock > 0 ? `${product.stock} Available` : 'Sold Out'}
               </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
