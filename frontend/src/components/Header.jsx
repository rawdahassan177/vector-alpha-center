import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Header({ navLinks, brandName }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkVariants = {
    hidden: { opacity: 0, y: -10 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFFDF5]/80 backdrop-blur-xl shadow-[0_8px_32px_0_rgba(234,127,175,0.12)]'
          : 'bg-transparent'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between h-20">
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight text-slate-900 font-['Nunito']"
            onClick={() => setMobileOpen(false)}
          >
            {brandName || "Rawda's Pixels"}
          </Link>

          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link, idx) => (
              <motion.div
                key={link.route}
                variants={linkVariants}
                initial="hidden"
                animate="visible"
                transition={{ delay: idx * 0.1 }}
              >
                <NavLink
                  to={link.route}
                  className={({ isActive }) =>
                    `relative px-4 py-2 rounded-[48px] font-['Nunito'] text-slate-900 transition-all duration-300 hover:bg-[#EA7FAF]/20 active:scale-95 ${
                      isActive
                        ? 'bg-[#EA7FAF]/20 text-[#EA7FAF] shadow-[0_4px_12px_0_rgba(234,127,175,0.25)]'
                        : ''
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {link.label}
                      {isActive && (
                        <motion.span
                          className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2 bg-[#EA7FAF] rounded-full"
                          layoutId="underline"
                          initial={false}
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                    </>
                  )}
                </NavLink>
              </motion.div>
            ))}
            <motion.div
              variants={linkVariants}
              initial="hidden"
              animate="visible"
              transition={{ delay: navLinks.length * 0.1 }}
            >
              <Link
                to="/contact"
                className="ml-4 px-5 py-2 rounded-[48px] bg-[#EA7FAF] text-white font-['Nunito'] font-semibold shadow-[0_8px_24px_0_rgba(234,127,175,0.4)] hover:shadow-[0_12px_32px_0_rgba(234,127,175,0.5)] active:scale-95 transition-all duration-300"
              >
                Contact Me
              </Link>
            </motion.div>
          </nav>

          <button
            className="md:hidden p-2 rounded-[48px] bg-white shadow-[0_4px_12px_0_rgba(0,0,0,0.08)] active:scale-95"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <Icon name={mobileOpen ? 'X' : 'Menu'} className="w-6 h-6 text-slate-900" />
          </button>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              className="md:hidden overflow-hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <nav className="flex flex-col gap-3 py-4">
                {navLinks.map((link) => (
                  <NavLink
                    key={link.route}
                    to={link.route}
                    className={({ isActive }) =>
                      `px-4 py-3 rounded-[48px] font-['Nunito'] text-slate-900 transition-all duration-300 hover:bg-[#B7A7F7]/20 active:scale-95 ${
                        isActive ? 'bg-[#EA7FAF]/20 text-[#EA7FAF]' : ''
                      }`
                    }
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                ))}
                <Link
                  to="/contact"
                  className="px-4 py-3 rounded-[48px] bg-[#EA7FAF] text-white font-['Nunito'] font-semibold shadow-[0_8px_24px_0_rgba(234,127,175,0.4)] active:scale-95 transition-all duration-300"
                  onClick={() => setMobileOpen(false)}
                >
                  Contact Me
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}