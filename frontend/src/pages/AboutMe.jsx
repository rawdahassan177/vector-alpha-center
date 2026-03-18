import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import Header from '../components/Header';
import SectionTitle from '../components/SectionTitle';
import ToolBadge from '../components/ToolBadge';

const Footer = lazy(() => import('../components/Footer'));

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const navLinks = [
  { route: '/', label: 'Home' },
  { route: '/portfolio', label: 'Portfolio' },
  { route: '/shop', label: 'Shop' },
  { route: '/about', label: 'About Me' }
];

const footerLinks = [
  { route: '/', label: 'Home' },
  { route: '/portfolio', label: 'Portfolio' },
  { route: '/shop', label: 'Shop' },
  { route: '/contact', label: 'Contact' }
];

export default function AboutMe() {
  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FFFDF5] font-['Nunito']">
      <Header navLinks={navLinks} brandName="Rawda's Pixels" />
      
      <main className="pt-32 pb-16">
        <section className="container mx-auto px-4 md:px-6 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12 md:gap-20">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <div className="relative">
                <img
                  src="https://images.pexels.com/photos/19351181/pexels-photo-19351181.jpeg"
                  alt="Rawda"
                  className="w-full max-w-md mx-auto rounded-[48px] shadow-[12px_12px_0_0_#EA7FAF,24px_24px_0_0_#B7A7F7,36px_36px_0_0_#F9D7E6] object-cover"
                  onError={(e) => (e.target.src = 'https://placehold.co/600x800/EA7FAF/FFFDF5?text=Rawda')}
                />
                <div className="absolute -top-6 -right-6 w-24 h-24 bg-[#B7A7F7]/20 rounded-full blur-2xl" />
                <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-[#EA7FAF]/20 rounded-full blur-2xl" />
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <SectionTitle text="About Me" />
              
              <div className="mt-8 space-y-6">
                <p className="text-lg text-slate-700 leading-relaxed">
                  Graphic designer specialized in social media designs and posters. I create vibrant, engaging visuals that help brands connect with their audiences across digital platforms.
                </p>
                
                <div className="flex flex-wrap gap-4 pt-4">
                  <ToolBadge toolName="Adobe Photoshop" />
                  <ToolBadge toolName="Canva" />
                </div>

                <div className="pt-8">
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-[#EA7FAF] to-[#B7A7F7] text-white rounded-[48px] font-semibold shadow-[8px_8px_0_0_#0f172a] hover:shadow-[6px_6px_0_0_#0f172a] active:shadow-[4px_4px_0_0_#0f172a] transition-all duration-300"
                  >
                    <Icon name="Sparkles" className="w-5 h-5" />
                    Start Custom Order
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <Suspense fallback={<div className="h-64" />}>
        <Footer footerLinks={footerLinks} />
      </Suspense>
    </div>
  );
}