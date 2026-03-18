import React from 'react';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function ShopGrid({ products = [], onBuy }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12 font-['Nunito']">
      {products.map((product, idx) => (
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: idx * 0.1, duration: 0.6, ease: 'easeOut' }}
          className="bg-[#FFFDF5] rounded-[48px] p-6 shadow-[12px_12px_24px_0_rgba(183,167,247,0.15),-12px_-12px_24px_0_rgba(255,253,245,0.8),inset_4px_4px_8px_0_rgba(183,167,247,0.1),inset_-4px_-4px_8px_0_rgba(255,253,245,0.6)] hover:shadow-[16px_16px_32px_0_rgba(183,167,247,0.2),-16px_-16px_32px_0_rgba(255,253,245,0.9),inset_4px_4px_8px_0_rgba(183,167,247,0.1),inset_-4px_-4px_8px_0_rgba(255,253,245,0.6)] transition-all duration-300"
        >
          <div className="aspect-square mb-4 rounded-[32px] overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              onError={(e) => {
                e.target.onerror = null;
                e.target.src = 'https://placehold.co/600x600/f3e8ff/9ca3af?text=Product';
              }}
            />
          </div>
          <h3 className="text-xl md:text-2xl font-bold text-slate-900 mb-2">{product.name}</h3>
          <p className="text-slate-700 mb-4">{product.description}</p>
          <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold text-[#EA7FAF]">${product.price}</span>
            <motion.button
              onClick={() => onBuy(product)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="bg-[#B7A7F7] text-white px-6 py-3 rounded-full font-semibold shadow-[6px_6px_12px_0_rgba(183,167,247,0.3),-6px_-6px_12px_0_rgba(255,253,245,0.7)] hover:shadow-[8px_8px_16px_0_rgba(183,167,247,0.4),-8px_-8px_16px_0_rgba(255,253,245,0.8)] active:scale-95 transition-all duration-200 flex items-center gap-2"
            >
              <Icon name="ShoppingBag" className="w-5 h-5" />
              Buy Now
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
}