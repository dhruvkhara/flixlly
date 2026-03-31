import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, PhoneCall } from 'lucide-react';
import './Navbar.css';

const navLinks = [
  { name: 'Home', href: '#' },
  { name: 'Services', href: '#' },
  { name: 'About Us', href: '#' },
  { name: 'Contact', href: '#' },
];

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`navbar ${scrolled ? 'nav-scrolled glass-panel' : ''}`}
    >
      <div className="nav-container">
        {/* Logo */}
        <a href="#" className="nav-logo">
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="logo-text"
          >
            FILXLYY<span className="logo-dot">.</span>
          </motion.div>
        </a>

        {/* Desktop Links */}
        <div className="nav-links">
          {navLinks.map((link, idx) => (
            <motion.a
              key={idx}
              href={link.href}
              className="nav-link"
              whileHover={{ y: -2 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {link.name}
              <span className="link-underline"></span>
            </motion.a>
          ))}
        </div>

        {/* CTA Button */}
        <div className="nav-actions">
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(230, 190, 138, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary"
          >
            <PhoneCall size={18} />
            <span>Consult Now</span>
          </motion.button>
          
          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mobile-menu glass-panel"
          >
            <div className="mobile-links">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={idx}
                  href={link.href}
                  className="mobile-link"
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
