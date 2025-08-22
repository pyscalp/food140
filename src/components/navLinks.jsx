// src/components/Navbar.jsx
import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X, UtensilsCrossed } from 'lucide-react';
import { motion } from 'framer-motion';
import Button from './Button';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Tentang Kami', path: '/tentang' },
  { name: 'Menu', path: '/menu' },
  { name: 'Galeri', path: '/galeri' },
];

function NavLinkItem({ path, name, onClick }) {
  return (
    <NavLink
      to={path}
      onClick={onClick}
      className={({ isActive }) =>
        `relative text-lg font-medium transition-colors duration-300 hover:text-brand-primary ${
          isActive ? 'text-brand-primary' : 'text-brand-text'
        }`
      }
    >
      {({ isActive }) => (
        <>
          {name}
          {isActive && (
            <motion.div
              className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-brand-primary"
              layoutId="underline"
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            />
          )}
        </>
      )}
    </NavLink>
  );
}

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (typeof window !== 'undefined') {
        setIsScrolled(window.scrollY > 10);
      }
    };
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', handleScroll);
      return () => window.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-brand-background/80 backdrop-blur-lg shadow-md' : 'bg-brand-background'}`}>
      <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-brand-text">
            <UtensilsCrossed className="w-8 h-8 text-brand-primary" />
            <span>Seblak Vera</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <NavLinkItem key={link.path} {...link} />
            ))}
          </div>

          <div className="hidden md:block">
            <Button as={Link} to="/kontak" variant="primary">
              Hubungi Kami
            </Button>
          </div>

          <div className="md:hidden">
            <button onClick={toggleMenu} aria-label="Toggle menu">
              {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="md:hidden absolute top-20 left-0 w-full bg-brand-background shadow-lg"
        >
          <div className="flex flex-col items-center space-y-6 py-8">
            {navLinks.map((link) => (
              <NavLinkItem key={link.path} {...link} onClick={toggleMenu} />
            ))}
            <Button as={Link} to="/kontak" variant="primary" onClick={toggleMenu}>
              Hubungi Kami
            </Button>
          </div>
        </motion.div>
      )}
    </header>
  );
}

export default Navbar;