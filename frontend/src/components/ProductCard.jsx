import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

function ProductCard({ product, onBuy }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.95 }}
      className="bg-[#FFFDF5] rounded-[48px] p-6 shadow-[12px_12px_24px_rgba(0,0,0,0.08),-12px_-12px_24px_rgba(255,255,255,0.8),inset_4px_4px_8px_rgba(0,0,0,0.05),inset_-4px_-4px_8px_rgba(255,255,255,0.5)]"
    >
      <div className="relative mb-4 overflow-hidden rounded-[36px]">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-64 object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/600x400/EA7FAF/FFFFFF?text=Design';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
      </div>

      <div className="space-y-3">
        <h3 className="font-['Nunito'] font-bold text-lg text-slate-900 leading-tight">
          {product.name}
        </h3>
        
        <p className="font-['Nunito'] text-sm text-slate-600 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-2">
          <span className="font-['Nunito'] font-extrabold text-2xl text-[#EA7FAF]">
            {formatPrice(product.price)}
          </span>
          
          <motion.button
            onClick={() => onBuy(product)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-[#B7A7F7] hover:bg-[#9F8AE6] text-white font-['Nunito'] font-bold px-6 py-3 rounded-full shadow-[6px_6px_12px_rgba(0,0,0,0.1),-6px_-6px_12px_rgba(255,255,255,0.7)] active:shadow-[inset_3px_3px_6px_rgba(0,0,0,0.1),inset_-3px_-3px_6px_rgba(255,255,255,0.7)] transition-all duration-300 flex items-center gap-2"
          >
            <Icon name="ShoppingCart" className="w-5 h-5" />
            Buy Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

export default ProductCard;