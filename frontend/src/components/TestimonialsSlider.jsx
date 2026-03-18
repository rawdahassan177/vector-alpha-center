import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const TestimonialsSlider = ({ testimonials = [] }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (testimonials.length === 0) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  if (testimonials.length === 0) return null;

  const active = testimonials[currentIndex];

  return (
    <section className="py-16 px-4 md:px-6 font-['Nunito'] bg-[#FFFDF5]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-4">Loved by Clients</h2>
          <p className="text-lg text-slate-700">What people are saying about Rawda's Pixels</p>
        </div>

        <div className="relative flex items-center justify-center">
          <button
            onClick={handlePrev}
            className="absolute left-0 z-10 p-3 rounded-full bg-white shadow-[6px_6px_0_0_#EA7FAF] hover:scale-105 active:scale-95 transition-transform duration-200"
            aria-label="Previous testimonial"
          >
            <Icon name="ChevronLeft" className="w-6 h-6 text-slate-900" />
          </button>

          <div className="w-full max-w-3xl overflow-hidden px-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="bg-white rounded-[48px] p-8 md:p-12 shadow-[12px_12px_0_0_#B7A7F7] text-center"
              >
                <div className="mb-6">
                  <img
                    src={active.avatar}
                    alt={active.name}
                    className="w-20 h-20 rounded-full mx-auto object-cover border-4 border-[#EA7FAF]"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://placehold.co/150x150/e2e8f0/64748b?text=User';
                    }}
                  />
                </div>

                <blockquote className="text-lg md:text-xl text-slate-800 mb-6 italic leading-relaxed">
                  “{active.text}”
                </blockquote>

                <div>
                  <p className="font-semibold text-slate-900 text-lg">{active.name}</p>
                  <p className="text-sm text-slate-600">{active.role}</p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <button
            onClick={handleNext}
            className="absolute right-0 z-10 p-3 rounded-full bg-white shadow-[6px_6px_0_0_#EA7FAF] hover:scale-105 active:scale-95 transition-transform duration-200"
            aria-label="Next testimonial"
          >
            <Icon name="ChevronRight" className="w-6 h-6 text-slate-900" />
          </button>
        </div>

        <div className="flex justify-center mt-8 gap-3">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                idx === currentIndex
                  ? 'bg-[#EA7FAF] scale-125'
                  : 'bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Go to testimonial ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSlider;