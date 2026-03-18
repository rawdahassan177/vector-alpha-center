import React, { useState } from 'react';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function CustomOrderForm({ onSubmit }) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    designType: '',
    projectDetails: '',
    budget: '',
    deliveryTime: ''
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Enter a valid email';
    if (!formData.designType) newErrors.designType = 'Please select a design type';
    if (!formData.projectDetails.trim()) newErrors.projectDetails = 'Project details are required';
    if (!formData.budget) newErrors.budget = 'Budget range is required';
    if (!formData.deliveryTime) newErrors.deliveryTime = 'Delivery time is required';
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    if (onSubmit) onSubmit(formData);
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
    setFormData({
      fullName: '',
      email: '',
      designType: '',
      projectDetails: '',
      budget: '',
      deliveryTime: ''
    });
  };

  const designOptions = [
    'Logo & Branding',
    'Social Media Graphics',
    'Print Design',
    'Packaging',
    'Digital Illustration',
    'Website Graphics',
    'Custom Pattern Design',
    'Other'
  ];

  const budgetOptions = [
    'Under $100',
    '$100 - $300',
    '$300 - $600',
    '$600 - $1000',
    'Over $1000'
  ];

  const deliveryOptions = [
    '1-3 days',
    '3-7 days',
    '1-2 weeks',
    '2-4 weeks',
    'Flexible'
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="w-full max-w-3xl mx-auto px-4 md:px-6 py-12"
    >
      <div className="text-center mb-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-3xl md:text-4xl font-bold text-slate-900 mb-3"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          Custom Design Request
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-lg text-slate-600"
          style={{ fontFamily: 'Nunito, sans-serif' }}
        >
          Let’s bring your vision to life with a bespoke design crafted just for you
        </motion.p>
      </div>

      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.7 }}
        className="bg-white rounded-[48px] p-8 md:p-12 shadow-[12px_12px_32px_rgba(0,0,0,0.08),-8px_-8px_24px_rgba(255,255,255,0.8),inset_4px_4px_12px_rgba(0,0,0,0.04),inset_-4px_-4px_12px_rgba(255,255,255,0.6)]"
        style={{ fontFamily: 'Nunito, sans-serif' }}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name *</label>
            <div className="relative">
              <Icon name="User" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="Your full name"
                className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${errors.fullName ? 'border-rose-400' : 'border-slate-200'} bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#EA7FAF] focus:border-transparent transition-all duration-300`}
              />
              {errors.fullName && <p className="text-xs text-rose-500 mt-1">{errors.fullName}</p>}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address *</label>
            <div className="relative">
              <Icon name="Mail" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="you@example.com"
                className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${errors.email ? 'border-rose-400' : 'border-slate-200'} bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#EA7FAF] focus:border-transparent transition-all duration-300`}
              />
              {errors.email && <p className="text-xs text-rose-500 mt-1">{errors.email}</p>}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-6"
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">Design Type *</label>
          <div className="relative">
            <Icon name="Brush" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            <select
              name="designType"
              value={formData.designType}
              onChange={handleChange}
              className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${errors.designType ? 'border-rose-400' : 'border-slate-200'} bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#EA7FAF] focus:border-transparent transition-all duration-300 appearance-none`}
            >
              <option value="" disabled>Select a design type</option>
              {designOptions.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
            <Icon name="ChevronDown" className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
            {errors.designType && <p className="text-xs text-rose-500 mt-1">{errors.designType}</p>}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mb-6"
        >
          <label className="block text-sm font-semibold text-slate-700 mb-2">Project Details *</label>
          <div className="relative">
            <Icon name="Edit3" className="absolute left-4 top-4 w-5 h-5 text-slate-400" />
            <textarea
              name="projectDetails"
              value={formData.projectDetails}
              onChange={handleChange}
              placeholder="Tell me about your project: goals, style preferences, inspirations..."
              rows={5}
              className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${errors.projectDetails ? 'border-rose-400' : 'border-slate-200'} bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#EA7FAF] focus:border-transparent transition-all duration-300 resize-none`}
            />
            {errors.projectDetails && <p className="text-xs text-rose-500 mt-1">{errors.projectDetails}</p>}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
          >
            <label className="block text-sm font-semibold text-slate-700 mb-2">Budget Range *</label>
            <div className="relative">
              <Icon name="DollarSign" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              <select
                name="budget"
                value={formData.budget}
                onChange={handleChange}
                className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${errors.budget ? 'border-rose-400' : 'border-slate-200'} bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#EA7FAF] focus:border-transparent transition-all duration-300 appearance-none`}
              >
                <option value="" disabled>Select your budget</option>
                {budgetOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <Icon name="ChevronDown" className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              {errors.budget && <p className="text-xs text-rose-500 mt-1">{errors.budget}</p>}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            <label className="block text-sm font-semibold text-slate-700 mb-2">Delivery Time *</label>
            <div className="relative">
              <Icon name="Clock" className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              <select
                name="deliveryTime"
                value={formData.deliveryTime}
                onChange={handleChange}
                className={`w-full pl-12 pr-4 py-3 rounded-2xl border ${errors.deliveryTime ? 'border-rose-400' : 'border-slate-200'} bg-slate-50 focus:outline-none focus:ring-2 focus:ring-[#EA7FAF] focus:border-transparent transition-all duration-300 appearance-none`}
              >
                <option value="" disabled>Select delivery time</option>
                {deliveryOptions.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <Icon name="ChevronDown" className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 pointer-events-none" />
              {errors.deliveryTime && <p className="text-xs text-rose-500 mt-1">{errors.deliveryTime}</p>}
            </div>
          </motion.div>
        </div>

        <motion.button
          type="submit"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.6 }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-gradient-to-r from-[#EA7FAF] to-[#B7A7F7] text-white font-bold py-4 px-6 rounded-2xl shadow-[8px_8px_0_0_#0f172a] hover:shadow-[6px_6px_0_0_#0f172a] active:shadow-[4px_4px_0_0_#0f172a] transition-all duration-300 flex items-center justify-center gap-3"
        >
          <Icon name="Send" className="w-5 h-5" />
          Send Request
        </motion.button>
      </motion.form>

      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="mt-8 p-6 bg-gradient-to-r from-emerald-50 to-teal-50 border border-emerald-200 rounded-2xl text-center"
          >
            <div className="flex items-center justify-center gap-3 text-emerald-700">
              <Icon name="CheckCircle" className="w-6 h-6" />
              <span className="font-semibold">Request Sent Successfully!</span>
            </div>
            <p className="text-sm text-emerald-600 mt-2">Thank you! I’ll get back to you within 24 hours.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}