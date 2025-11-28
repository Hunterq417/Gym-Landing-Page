import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

export const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(() => {
    // Check localStorage for saved theme preference
    const savedTheme = localStorage.getItem('aura-fitness-theme');
    if (savedTheme) {
      return savedTheme === 'dark';
    }
    // Check system preference
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  });

  useEffect(() => {
    // Save theme preference
    localStorage.setItem('aura-fitness-theme', isDark ? 'dark' : 'light');
    
    // Update CSS custom properties
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark-theme');
    } else {
      root.classList.remove('dark-theme');
    }
  }, [isDark]);

  const toggleTheme = () => {
    setIsDark(prev => !prev);
  };

  const theme = {
    isDark,
    toggleTheme,
    colors: {
      primary: isDark ? '#ff7849' : '#ff6b35',
      secondary: isDark ? '#ffa366' : '#f7931e',
      background: isDark ? '#0f0f0f' : '#ffffff',
      surface: isDark ? '#1a1a1a' : '#ffffff',
      surfaceHover: isDark ? '#2a2a2a' : '#f8f9fa',
      text: isDark ? '#ffffff' : '#2c3e50',
      textSecondary: isDark ? '#b0b0b0' : '#666666',
      textMuted: isDark ? '#888888' : '#999999',
      border: isDark ? '#333333' : '#e1e1e1',
      shadow: isDark ? 'rgba(0, 0, 0, 0.5)' : 'rgba(0, 0, 0, 0.1)',
      shadowHover: isDark ? 'rgba(0, 0, 0, 0.7)' : 'rgba(0, 0, 0, 0.15)',
      gradient: isDark 
        ? 'linear-gradient(135deg, #ff7849, #ffa366)' 
        : 'linear-gradient(135deg, #ff6b35, #f7931e)',
      cardGradient: isDark
        ? 'linear-gradient(135deg, #1a1a1a, #2a2a2a)'
        : 'linear-gradient(135deg, #ffffff, #f8f9fa)'
    }
  };

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
};