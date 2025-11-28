import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);
  const { colors } = useTheme();

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: 'easeOut' }
    }
  };

  const statsData = [
    { number: '2000+', label: 'Happy Members', icon: 'fa-users' },
    { number: '25+', label: 'Expert Trainers', icon: 'fa-dumbbell' },
    { number: '24/7', label: 'Gym Access', icon: 'fa-clock' },
    { number: '5', label: 'Years Experience', icon: 'fa-trophy' }
  ];

  return (
    <motion.section
      id="home"
      className="hero"
      style={{
        background: `linear-gradient(135deg, 
          ${colors.background}E6 0%, 
          ${colors.surface}CC 50%, 
          ${colors.background}E6 100%), 
          url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-4.0.3') center/cover`,
        color: colors.text,
        position: 'relative',
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center'
      }}
      initial="hidden"
      animate="visible"
      variants={containerVariants}
    >
      {/* Animated Background Elements */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: `linear-gradient(45deg, ${colors.primary}15, ${colors.secondary}15)`,
        zIndex: 1
      }}></div>

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          style={{
            position: 'absolute',
            width: Math.random() * 100 + 50,
            height: Math.random() * 100 + 50,
            background: `${colors.primary}20`,
            borderRadius: '50%',
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            zIndex: 1
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.3, 0.7, 0.3],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 3 + Math.random() * 2,
            repeat: Infinity,
            delay: i * 0.5
          }}
        />
      ))}

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <motion.div className="hero-content" variants={itemVariants}>
          <motion.h1
            style={{
              fontSize: 'clamp(2.5rem, 8vw, 5rem)',
              fontWeight: '900',
              marginBottom: '30px',
              textAlign: 'center',
              color: colors.text,
            }}
            variants={itemVariants}
          >
            Transform Your <motion.span
              style={{
                color: colors.primary,
                display: 'inline-block'
              }}
              animate={{
                textShadow: [
                  `0 0 10px ${colors.primary}`,
                  `0 0 20px ${colors.primary}`,
                  `0 0 10px ${colors.primary}`
                ]
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >Body</motion.span><br />
            Build Your <motion.span
              style={{
                color: colors.secondary,
                display: 'inline-block'
              }}
              animate={{
                textShadow: [
                  `0 0 10px ${colors.secondary}`,
                  `0 0 20px ${colors.secondary}`,
                  `0 0 10px ${colors.secondary}`
                ]
              }}
              transition={{ duration: 2, repeat: Infinity, delay: 1 }}
            >Future</motion.span>
          </motion.h1>

          <motion.p
            style={{
              fontSize: 'clamp(1rem, 3vw, 1.4rem)',
              marginBottom: '50px',
              maxWidth: '700px',
              margin: '0 auto 50px',
              textAlign: 'center',
              color: colors.textSecondary,
              lineHeight: 1.8
            }}
            variants={itemVariants}
          >
            Join <strong style={{ color: colors.primary }}>Aura Fitness</strong> and unlock your potential with state-of-the-art equipment,
            certified trainers, and a supportive community. Experience the best fitness journey
            right here in the heart of India!&nbsp;🇮🇳
          </motion.p>

          <motion.div
            className="hero-buttons"
            style={{
              display: 'flex',
              gap: '25px',
              justifyContent: 'center',
              flexWrap: 'wrap',
              marginBottom: '60px'
            }}
            variants={itemVariants}
          >
            <motion.button
              className="btn btn-primary"
              onClick={() => scrollToSection('pricing')}
              whileHover={{
                scale: 1.05,
                boxShadow: `0 10px 30px ${colors.primary}40`
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '18px 40px',
                fontSize: '1.2rem',
                fontWeight: '600',
                borderRadius: '50px'
              }}
            >
              <motion.i
                className="fas fa-rocket"
                style={{ marginRight: '10px' }}
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 2, repeat: Infinity }}
              ></motion.i>
              Start Your Journey
            </motion.button>

            <motion.button
              className="btn btn-outline"
              onClick={() => scrollToSection('about')}
              whileHover={{
                scale: 1.05,
                backgroundColor: colors.surface,
                color: colors.text
              }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: '18px 40px',
                fontSize: '1.2rem',
                fontWeight: '600',
                borderRadius: '50px',
                borderColor: colors.primary,
                color: colors.primary
              }}
            >
              <i className="fas fa-play-circle" style={{ marginRight: '10px' }}></i>
              Watch Demo
            </motion.button>
          </motion.div>
        </motion.div>
      </div>

      {/* Enhanced Floating Stats */}
      <motion.div
        className="hero-stats"
        style={{
          position: 'absolute',
          bottom: '40px',
          left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex',
          gap: '20px',
          zIndex: 3,
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        {statsData.map((stat, index) => (
          <motion.div
            key={index}
            className="stat-item"
            style={{
              background: `${colors.surface}E6`,
              backdropFilter: 'blur(20px)',
              border: `1px solid ${colors.border}60`,
              padding: '25px 20px',
              borderRadius: '20px',
              textAlign: 'center',
              minWidth: '140px',
              boxShadow: `0 10px 30px ${colors.shadow}`
            }}
            whileHover={{
              scale: 1.05,
              y: -5,
              boxShadow: `0 15px 40px ${colors.shadow}`
            }}
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 1.5 + index * 0.1, duration: 0.6 }}
          >
            <motion.div
              style={{
                fontSize: '2rem',
                color: colors.primary,
                marginBottom: '8px'
              }}
              animate={{
                scale: [1, 1.1, 1],
                rotate: [0, 5, -5, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: index * 0.5
              }}
            >
              <i className={`fas ${stat.icon}`}></i>
            </motion.div>
            <div
              className="stat-number"
              style={{
                fontSize: '2.2rem',
                fontWeight: '800',
                color: colors.primary,
                marginBottom: '5px'
              }}
            >
              {stat.number}
            </div>
            <div
              className="stat-label"
              style={{
                fontSize: '0.9rem',
                color: colors.textSecondary,
                fontWeight: '500'
              }}
            >
              {stat.label}
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        style={{
          position: 'absolute',
          bottom: '20px',
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          cursor: 'pointer'
        }}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        onClick={() => scrollToSection('about')}
      >
        <i
          className="fas fa-chevron-down"
          style={{
            fontSize: '1.5rem',
            color: colors.primary,
            opacity: 0.7
          }}
        ></i>
      </motion.div>
    </motion.section>
  );
};

export default Hero;