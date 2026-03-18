import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function DesignModal({ open, design, onClose }) {
  if (!design) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-40 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 20 }}
            className="relative w-full max-w-3xl bg-[#FFFDF5] rounded-[48px] shadow-[12px_12px_24px_rgba(0,0,0,0.08),inset_4px_4px_12px_rgba(255,255,255,0.6),inset_-4px_-4px_12px_rgba(0,0,0,0.04)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-white rounded-full shadow-md hover:scale-110 active:scale-95 transition-transform duration-200"
            >
              <Icon name="X" className="w-5 h-5 text-slate-700" />
            </button>

            <div className="grid md:grid-cols-2 gap-8 p-8 md:p-10">
              <div className="flex items-center justify-center">
                <img
                  src={design.image}
                  alt={design.title}
                  className="w-full h-auto max-h-80 object-cover rounded-[48px] shadow-lg"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://placehold.co/600x600/FFFDF5/EA7FAF?text=Design';
                  }}
                />
              </div>

              <div className="flex flex-col justify-center space-y-6">
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 font-['Nunito']">
                  {design.title}
                </h2>

                <p className="text-slate-700 leading-relaxed">
                  {design.description}
                </p>

                <div>
                  <h3 className="text-lg font-semibold text-slate-800 mb-2 font-['Nunito']">Tools Used</h3>
                  <div className="flex flex-wrap gap-2">
                    {design.tools.map((tool, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-[#B7A7F7] text-white rounded-full text-sm font-medium"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-2xl font-bold text-[#EA7FAF]">{design.price}</span>
                  <button className="px-6 py-3 bg-[#EA7FAF] text-white rounded-[48px] shadow-lg hover:scale-105 active:scale-95 transition-transform duration-200 font-semibold">
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}