import React from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

export default function Footer({ footerLinks }) {
  const socials = [
    { name: 'Instagram', icon: 'Instagram', href: 'https://instagram.com' },
    { name: 'Behance', icon: 'Image', href: 'https://behance.net' },
    { name: 'Email', icon: 'Mail', href: 'mailto:hello@rawdapixels.com' }
  ];

  return (
    <footer className="bg-[#FFFDF5] font-['Nunito']">
      <div className="container mx-auto px-4 md:px-6 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12"
        >
          <div className="md:col-span-1">
            <Link to="/" className="inline-block mb-4">
              <span className="text-2xl font-bold text-[#0F172A]">Rawda's Pixels</span>
            </Link>
            <p className="text-[#0F172A] opacity-80 max-w-xs">
              Creative, colorful and soft designs for the modern world. Let's make something beautiful together.
            </p>
          </div>

          <nav className="md:col-span-1">
            <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Explore</h3>
            <ul className="space-y-3">
              {footerLinks?.map((link) => (
                <li key={link.route}>
                  <Link
                    to={link.route}
                    className="text-[#0F172A] opacity-70 hover:opacity-100 transition-opacity duration-300"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-1">
            <h3 className="text-lg font-semibold text-[#0F172A] mb-4">Follow Me</h3>
            <div className="flex gap-4">
              {socials.map((social) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-12 h-12 rounded-full bg-white shadow-[4px_4px_8px_0_rgba(0,0,0,0.08),-4px_-4px_8px_0_rgba(255,255,255,0.8)] flex items-center justify-center text-[#0F172A] hover:text-[#EA7FAF] transition-colors duration-300"
                >
                  <Icon name={social.icon} className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-[#0F172A] border-opacity-10 text-center"
        >
          <p className="text-sm text-[#0F172A] opacity-60">
            © {new Date().getFullYear()} Rawda's Pixels. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}