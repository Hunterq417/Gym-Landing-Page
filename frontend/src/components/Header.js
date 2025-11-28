import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggleTheme, colors } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <motion.header 
      className={`header ${isScrolled ? 'scrolled' : ''}`}
      style={{
        background: isScrolled 
          ? `${colors.surface}CC` 
          : `${colors.surface}95`,
        backdropFilter: 'blur(20px)',
        borderBottom: `1px solid ${colors.border}40`
      }}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      <div className="container">
        <motion.a 
          href="#home" 
          className="logo" 
          onClick={() => scrollToSection('home')}
          style={{ color: colors.text }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Aura<span style={{ color: colors.primary }}>Fitness</span>
        </motion.a>
        
        <nav style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <ul className="nav-menu">
            {[
              { name: 'Home', section: 'home' },
              { name: 'About', section: 'about' },
              { name: 'Services', section: 'services' },
              { name: 'Pricing', section: 'pricing' },
              { name: 'Reviews', section: 'testimonials' },
              { name: 'Contact', section: 'contact' }
            ].map((item, index) => (
              <motion.li
                key={item.section}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
              >
                <a 
                  href={`#${item.section}`} 
                  onClick={(e) => { e.preventDefault(); scrollToSection(item.section); }}
                  style={{ color: colors.text }}
                >
                  {item.name}
                </a>
              </motion.li>
            ))}
            <motion.li
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 }}
            >
              <motion.a 
                href="#pricing" 
                className="btn btn-primary"
                onClick={(e) => { e.preventDefault(); scrollToSection('pricing'); }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <i className="fas fa-dumbbell" style={{ marginRight: '8px' }}></i>
                Join Now
              </motion.a>
            </motion.li>
          </ul>
          
          {/* Theme Toggle */}
          <motion.button
            className="theme-toggle"
            onClick={toggleTheme}
            style={{
              background: colors.surface,
              border: `1px solid ${colors.border}`,
              borderRadius: '50%',
              width: '45px',
              height: '45px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              color: colors.text,
              fontSize: '1.2rem',
              boxShadow: `0 4px 15px ${colors.shadow}`
            }}
            whileHover={{ scale: 1.1, rotate: 180 }}
            whileTap={{ scale: 0.9 }}
            transition={{ duration: 0.3 }}
          >
            <motion.i 
              className={isDark ? 'fas fa-sun' : 'fas fa-moon'}
              animate={{ rotate: isDark ? 0 : 360 }}
              transition={{ duration: 0.5 }}
            ></motion.i>
          </motion.button>
          
          <motion.button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{
              background: 'transparent',
              border: 'none',
              fontSize: '1.5rem',
              color: colors.text,
              cursor: 'pointer'
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            <motion.i 
              className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}
              animate={{ rotate: isMobileMenuOpen ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            ></motion.i>
          </motion.button>
        </nav>
        
        {/* Enhanced Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div 
              className="mobile-menu"
              style={{
                background: `${colors.surface}F0`,
                backdropFilter: 'blur(20px)',
                borderTop: `1px solid ${colors.border}`,
                boxShadow: `0 10px 25px ${colors.shadow}`
              }}
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ul>
                {[
                  { name: 'Home', section: 'home', icon: 'fa-home' },
                  { name: 'About', section: 'about', icon: 'fa-info-circle' },
                  { name: 'Services', section: 'services', icon: 'fa-dumbbell' },
                  { name: 'Pricing', section: 'pricing', icon: 'fa-tags' },
                  { name: 'Reviews', section: 'testimonials', icon: 'fa-star' },
                  { name: 'Contact', section: 'contact', icon: 'fa-envelope' }
                ].map((item, index) => (
                  <motion.li
                    key={item.section}
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a 
                      href={`#${item.section}`} 
                      onClick={(e) => { e.preventDefault(); scrollToSection(item.section); }}
                      style={{ 
                        color: colors.text,
                        display: 'flex',
                        alignItems: 'center',
                        gap: '12px'
                      }}
                    >
                      <i className={`fas ${item.icon}`} style={{ color: colors.primary }}></i>
                      {item.name}
                    </a>
                  </motion.li>
                ))}
                <motion.li
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  style={{ marginTop: '10px' }}
                >
                  <button
                    className="btn btn-primary"
                    onClick={() => {
                      scrollToSection('pricing');
                      setIsMobileMenuOpen(false);
                    }}
                    style={{ width: '100%' }}
                  >
                    <i className="fas fa-dumbbell" style={{ marginRight: '8px' }}></i>
                    Join Aura Fitness
                  </button>
                </motion.li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
};

export default Header;