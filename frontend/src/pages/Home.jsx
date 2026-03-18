import React, { useState, useEffect, lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { faker } from '@faker-js/faker';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import SectionTitle from '../components/SectionTitle';
import PortfolioGrid from '../components/PortfolioGrid';
import TestimonialsSlider from '../components/TestimonialsSlider';

const Footer = lazy(() => import('../components/Footer'));

const fake = {
  uuid: () => faker.string?.uuid?.() || Math.random().toString(36).slice(2),
  productName: () => faker.commerce?.productName?.() || 'Design Project',
  sentence: () => faker.lorem?.sentence?.() || 'A creative and beautiful design.',
  fullName: () => faker.person?.fullName?.() || 'Jane Doe',
  jobTitle: () => faker.person?.jobTitle?.() || 'Client',
  recentDate: () => faker.date?.recent?.()?.toISOString?.() || new Date().toISOString(),
};

const generateMockDesigns = (count = 6) => {
  const categories = ['Social Media Posts', 'Print Design', 'Branding', 'Digital Illustration', 'Packaging', 'Website Graphics'];
  const tools = ['Photoshop', 'Canva', 'Illustrator', 'Figma', 'Procreate'];
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    title: fake.productName(),
    category: categories[Math.floor(Math.random() * categories.length)],
    description: fake.sentence(),
    tools: [tools[Math.floor(Math.random() * tools.length)], tools[Math.floor(Math.random() * tools.length)]],
    image: `https://images.pexels.com/photos/8833459/pexels-photo-8833459.jpeg`
  }));
};

const generateMockTestimonials = (count = 5) => {
  return Array.from({ length: count }, () => ({
    id: fake.uuid(),
    name: fake.fullName(),
    role: fake.jobTitle(),
    text: fake.sentence(),
    avatar: 'https://placehold.co/150x150/e2e8f0/64748b?text=User'
  }));
};

function Home() {
  const [designs] = useState(() => generateMockDesigns(6));
  const [testimonials] = useState(() => generateMockTestimonials(5));

  const navLinks = [
    { route: '/', label: 'Home' },
    { route: '/portfolio', label: 'Portfolio' },
    { route: '/shop', label: 'Shop' },
    { route: '/about', label: 'About Me' }
  ];

  const handleViewWork = () => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  const handleContactMe = () => window.location.href = '/contact';

  return (
    <div className="bg-[#FFFDF5] min-h-screen font-['Nunito']">
      <Header navLinks={navLinks} brandName="Rawda's Pixels" />

      <HeroSection
        brandName="Rawda's Pixels"
        intro="Creative, colorful and soft designs for the modern world. Let's make something beautiful together."
        onViewWork={handleViewWork}
        onContactMe={handleContactMe}
      />

      <section id="portfolio" className="py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center mb-12">
          <SectionTitle text="Portfolio" />
        </div>
        <PortfolioGrid designs={designs} onClick={(d) => console.log(d)} />
      </section>

      <section className="py-12 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center mb-12">
          <SectionTitle text="Testimonials" />
        </div>
        <TestimonialsSlider testimonials={testimonials} />
      </section>

      <section className="py-16 px-4 md:px-6">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-[#EA7FAF]/20 to-[#B7A7F7]/20 rounded-[48px] p-8 md:p-12 shadow-[12px_12px_0_0_#0F172A]"
          >
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Need a Custom Design?</h3>
            <p className="text-lg text-slate-700 mb-8 max-w-2xl mx-auto">
              Let's bring your vision to life with a bespoke design crafted just for you. I reply within 24 hours!
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#EA7FAF] text-white rounded-[48px] text-lg font-semibold shadow-[8px_8px_0_0_#0F172A] hover:shadow-[12px_12px_0_0_#0F172A] active:scale-95 transition-all duration-300"
            >
              <Icons.Sparkles className="w-5 h-5" />
              Request Custom Design
            </Link>
          </motion.div>
        </div>
      </section>

      <Suspense fallback={<div className="h-64" />}>
        <Footer footerLinks={navLinks} />
      </Suspense>

      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-0">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 w-32 h-32 bg-[#EA7FAF]/20 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ x: [0, 30, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-10 w-40 h-40 bg-[#B7A7F7]/20 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
}

export default Home;