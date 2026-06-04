import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../context/ShopContext';

export const ProductCard: React.FC<{ product: Product }> = ({ product }) => {
  return (
    <Link to={`/product/${product.id}`} className="bg-[#161616] p-4 rounded-lg flex flex-col group cursor-pointer border border-white/5 hover:border-amber-500/30 transition-colors h-full">
      <div className="relative aspect-square overflow-hidden bg-[#0F0F0F] rounded mb-4">
        <img
          src={product.image}
          alt={product.name}
          className="object-cover w-full h-full transform transition-transform duration-500 group-hover:scale-105 opacity-80 group-hover:opacity-100"
        />
        {product.stock === 0 && (
          <div className="absolute top-2 right-2 bg-white text-black text-[9px] font-bold px-1.5 py-0.5 uppercase">
            Sold Out
          </div>
        )}
      </div>
      <div className="flex justify-between items-start flex-grow">
        <div>
          <h3 className="text-xs font-bold text-white">
            {product.name}
          </h3>
          <p className="text-[10px] text-white/40 mt-1">{product.category}</p>
        </div>
        <p className="text-xs font-bold text-amber-500 shrink-0 ml-2">
          KES {product.price.toLocaleString()}
        </p>
      </div>
    </Link>
  );
};
