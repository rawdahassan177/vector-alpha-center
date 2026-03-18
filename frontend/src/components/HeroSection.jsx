import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

function HeroSection({ brandName, intro, onViewWork, onContactMe }) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 12 }
    }
  };

  const buttonVariants = {
    hover: { scale: 1.05, transition: { type: 'spring', stiffness: 400 } },
    tap: { scale: 0.95 }
  };

  return (
    <section className="min-h-screen flex items-center justify-center px-4 md:px-6 font-['Nunito'] bg-[#FFFDF5]">
      <motion.div
        className="container mx-auto max-w-5xl text-center"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-block px-6 py-2 bg-[#EA7FAF]/20 text-[#EA7FAF] rounded-full text-sm md:text-base font-medium">
            Rawda's Pixels
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-slate-900 mb-6 leading-tight"
        >
          {brandName}
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-lg md:text-xl lg:text-2xl text-slate-700 max-w-3xl mx-auto mb-10 leading-relaxed"
        >
          {intro}
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <motion.button
            onClick={onViewWork}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="px-8 py-4 bg-[#B7A7F7] text-white rounded-[48px] text-lg font-semibold shadow-[8px_8px_0_0_#0F172A] hover:shadow-[12px_12px_0_0_#0F172A] active:shadow-[4px_4px_0_0_#0F172A] transition-shadow duration-300"
          >
            View My Work
          </motion.button>

          <motion.button
            onClick={onContactMe}
            variants={buttonVariants}
            whileHover="hover"
            whileTap="tap"
            className="px-8 py-4 bg-white text-[#EA7FAF] border-2 border-[#EA7FAF] rounded-[48px] text-lg font-semibold shadow-[8px_8px_0_0_#EA7FAF] hover:shadow-[12px_12px_0_0_#EA7FAF] active:shadow-[4px_4px_0_0_#EA7FAF] transition-shadow duration-300"
          >
            Custom Order
          </motion.button>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-12 flex justify-center gap-6 text-slate-500"
        >
          <div className="flex items-center gap-2">
            <Icons.Palette className="w-5 h-5" />
            <span className="text-sm">Creative Portfolio</span>
          </div>
          <div className="flex items-center gap-2">
            <Icons.ShoppingBag className="w-5 h-5" />
            <span className="text-sm">Ready-to-Buy Designs</span>
          </div>
          <div className="flex items-center gap-2">
            <Icons.Sparkles className="w-5 h-5" />
            <span className="text-sm">Custom Orders</span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSection;