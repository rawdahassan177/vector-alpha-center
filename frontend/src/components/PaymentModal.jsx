import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function PaymentModal({ open, product, onClose }) {
  const [method, setMethod] = useState('Credit Card');
  const [processing, setProcessing] = useState(false);

  const handleConfirm = () => {
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 40 }}
            transition={{ type: 'spring', damping: 20 }}
            className="bg-[#FFFDF5] rounded-[48px] p-8 w-full max-w-md shadow-[8px_8px_0_0_#EA7FAF,16px_16px_0_0_#B7A7F7,24px_24px_0_0_#D1C4E9,32px_32px_0_0_#E8E5F3] relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 text-[#0F172A] hover:text-[#EA7FAF] transition-colors duration-300"
            >
              <Icon name="X" className="w-6 h-6" />
            </button>

            <div className="mb-6">
              <h2 className="text-2xl font-bold text-[#0F172A] font-['Nunito']">Complete Purchase</h2>
              <p className="text-[#0F172A] opacity-80 mt-1">You’re about to buy:</p>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <img
                src={product.image}
                alt={product.name}
                className="w-20 h-20 object-cover rounded-[24px]"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/150x150/EA7FAF/FFFFFF?text=Design';
                }}
              />
              <div>
                <h3 className="font-semibold text-[#0F172A] font-['Nunito']">{product.name}</h3>
                <p className="text-[#0F172A] opacity-70">${product.price.toFixed(2)}</p>
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-semibold text-[#0F172A] mb-3">Payment Method</label>
              <div className="grid grid-cols-2 gap-4">
                {['Credit Card', 'PayPal'].map((m) => (
                  <button
                    key={m}
                    onClick={() => setMethod(m)}
                    className={`rounded-[24px] border-2 px-4 py-3 flex items-center justify-center gap-2 transition-all duration-300 ${
                      method === m
                        ? 'border-[#EA7FAF] bg-[#EA7FAF] bg-opacity-10 text-[#EA7FAF]'
                        : 'border-[#B7A7F7] text-[#0F172A] hover:bg-[#B7A7F7] hover:bg-opacity-10'
                    }`}
                  >
                    <Icon name={m === 'PayPal' ? 'Brand' : 'CreditCard'} className="w-5 h-5" />
                    <span className="font-medium font-['Nunito']">{m}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleConfirm}
              disabled={processing}
              className="w-full bg-[#EA7FAF] text-white font-bold py-4 rounded-[24px] shadow-[4px_4px_0_0_#B7A7F7] hover:shadow-[6px_6px_0_0_#B7A7F7] active:scale-95 transition-all duration-300 font-['Nunito']"
            >
              {processing ? (
                <span className="flex items-center justify-center gap-2">
                  <Icon name="Loader2" className="w-5 h-5 animate-spin" />
                  Processing...
                </span>
              ) : (
                `Pay $${product.price.toFixed(2)}`
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}