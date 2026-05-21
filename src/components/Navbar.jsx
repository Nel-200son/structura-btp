import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { path: '/', label: 'Accueil' },
    { path: '/services', label: 'Services' },
    { path: '/realisations', label: 'Réalisations' },
    { path: '/contact', label: 'Contact' },
  ];

  // Burger Menu Animation Variants
  const burgerLine1 = {
    closed: { rotate: 0, y: 0 },
    opened: { rotate: 45, y: 6 }
  };
  const burgerLine2 = {
    closed: { opacity: 1 },
    opened: { opacity: 0 }
  };
  const burgerLine3 = {
    closed: { rotate: 0, y: 0 },
    opened: { rotate: -45, y: -6 }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-bg/95 backdrop-blur-md shadow-md py-4 border-b border-border/20'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2" onClick={() => setIsMobileMenuOpen(false)}>
          <svg
            className="h-8 w-8 text-gold"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-7.5 2.727m0 15.273V5.727m0 0L5.25 9m0 12v-9"
            />
          </svg>
          <span className="font-bebas text-2xl tracking-wider text-charcoal">
            STRUCTURA<span className="text-gold">.BTP</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `font-barlow-condensed text-sm uppercase tracking-widest transition-colors hover:text-gold ${
                  isActive ? 'text-gold font-bold' : 'text-charcoal'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop CTA Button */}
        <div className="hidden md:block">
          <Link
            to="/contact"
            className="btn-trapeze inline-block bg-gold hover:bg-copper text-charcoal hover:text-bg font-barlow-condensed text-sm font-bold uppercase tracking-widest px-6 py-2.5 transition-all duration-300"
          >
            Devis gratuit
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex flex-col gap-1 w-6 h-6 justify-center items-center z-50 focus:outline-none"
          aria-label="Toggle menu"
        >
          <motion.span
            className="w-5 h-[2px] bg-charcoal block origin-center"
            variants={burgerLine1}
            animate={isMobileMenuOpen ? 'opened' : 'closed'}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="w-5 h-[2px] bg-charcoal block"
            variants={burgerLine2}
            animate={isMobileMenuOpen ? 'opened' : 'closed'}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="w-5 h-[2px] bg-charcoal block origin-center"
            variants={burgerLine3}
            animate={isMobileMenuOpen ? 'opened' : 'closed'}
            transition={{ duration: 0.2 }}
          />
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden absolute top-full left-0 right-0 bg-bg border-b border-border shadow-lg overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-6">
              {navLinks.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={({ isActive }) =>
                    `font-barlow-condensed text-lg uppercase tracking-wider ${
                      isActive ? 'text-gold font-bold' : 'text-charcoal'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="btn-trapeze text-center bg-gold text-charcoal font-barlow-condensed text-sm font-bold uppercase tracking-widest py-3 mt-2"
              >
                Devis gratuit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
