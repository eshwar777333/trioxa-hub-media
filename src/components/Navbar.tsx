import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

import Logo from './Logo';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'About', path: '/about' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled ? 'py-3 glass-dark shadow-[0_8px_32px_rgba(0,0,0,0.3)]' : 'py-6 bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <Link to="/" className="flex items-center gap-3 group">
          <Logo />
          <div className="flex flex-col leading-none">
            <span className="font-display font-bold text-lg sm:text-xl tracking-tight">
              TRIOXA<span className="text-primary">HUB</span>
            </span>
            <span className="text-[7px] sm:text-[8px] font-bold uppercase tracking-[0.3em] text-white/40">Media Agency</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-xs font-bold uppercase tracking-widest transition-all hover:text-primary relative group ${
                location.pathname === link.path ? 'text-primary' : 'text-white/60'
              }`}
            >
              {link.name}
              <span className={`absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full ${
                location.pathname === link.path ? 'w-full' : ''
              }`} />
            </Link>
          ))}
          <Link
            to="/contact"
            className="bg-gradient-to-r from-primary to-secondary hover:shadow-[0_0_20px_rgba(99,102,241,0.4)] px-8 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all hover:scale-105 flex items-center gap-2"
          >
            Get Started <ChevronRight size={14} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden w-10 h-10 flex items-center justify-center glass rounded-xl text-white" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-[60] bg-dark flex flex-col md:hidden"
          >
            <div className="p-6 flex justify-between items-center border-b border-white/5">
              <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-3">
                <Logo />
                <span className="font-display font-bold text-xl tracking-tight">
                  TRIOXA<span className="text-primary">HUB</span>
                </span>
              </Link>
              <button 
                className="w-12 h-12 flex items-center justify-center glass rounded-2xl text-white" 
                onClick={() => setIsOpen(false)}
              >
                <X size={28} />
              </button>
            </div>

            <div className="flex-grow flex flex-col justify-center px-10 gap-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + i * 0.1 }}
                >
                  <Link
                    to={link.path}
                    onClick={() => setIsOpen(false)}
                    className={`text-4xl font-display font-bold tracking-tight transition-colors ${
                      location.pathname === link.path ? 'text-primary' : 'text-white'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
              >
                <Link
                  to="/contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-block bg-gradient-to-r from-primary to-secondary px-10 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-primary/20 mt-4"
                >
                  Get Started
                </Link>
              </motion.div>
            </div>

            <div className="p-10 border-t border-white/5 flex justify-between items-center">
              <p className="text-white/40 text-sm font-medium uppercase tracking-widest">Trioxa Hub Media</p>
              <div className="flex gap-4">
                <div className="w-10 h-10 glass rounded-xl flex items-center justify-center text-white/60">
                  <Logo className="scale-50" />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
