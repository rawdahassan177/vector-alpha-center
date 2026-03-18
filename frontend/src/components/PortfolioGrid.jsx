import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PortfolioGrid({ designs, onClick }) {
  return (
    <section className="py-12 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, staggerChildren: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          {designs.map((design, index) => (
            <motion.div
              key={design.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group cursor-pointer"
              onClick={() => onClick(design)}
            >
              <div className="bg-white rounded-[48px] shadow-[16px_16px_0_0_#EA7FAF] hover:shadow-[20px_20px_0_0_#B7A7F7] transition-all duration-300 active:scale-95 overflow-hidden">
                <div className="aspect-[4/3] overflow-hidden rounded-[48px]">
                  <img
                    src={design.image}
                    alt={design.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/800x600/EA7FAF/FFFDF5?text=Design';
                    }}
                  />
                </div>
                <div className="p-6 md:p-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="inline-flex items-center gap-2 px-4 py-2 bg-[#B7A7F7]/20 text-[#B7A7F7] rounded-full text-sm font-medium">
                      <Icon name="Tag" className="w-4 h-4" />
                      {design.category}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-slate-900 font-['Nunito'] group-hover:text-[#EA7FAF] transition-colors duration-300">
                    {design.title}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}