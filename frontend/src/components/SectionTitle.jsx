import React from 'react';
import { motion } from 'framer-motion';

export default function SectionTitle({ text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true }}
      className="relative inline-block"
    >
      <h2 className="text-4xl md:text-5xl font-['Nunito'] font-bold text-slate-900 select-none">
        {text}
      </h2>
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: '100%' }}
        transition={{ duration: 1, ease: 'easeOut', delay: 0.2 }}
        viewport={{ once: true }}
        className="absolute -bottom-2 left-0 h-2 bg-gradient-to-r from-[#EA7FAF] to-[#B7A7F7] rounded-[48px]"
      />
    </motion.div>
  );
}