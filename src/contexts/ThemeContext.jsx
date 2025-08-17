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
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Load theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
      setIsDarkMode(savedTheme === 'dark');
    }
  }, []);

  // Save theme to localStorage when it changes
  useEffect(() => {
    localStorage.setItem('portfolio-theme', isDarkMode ? 'dark' : 'light');
    // Update CSS custom properties for theme
    const root = document.documentElement;
    if (isDarkMode) {
      root.style.setProperty('--bg-primary', '#050816');
      root.style.setProperty('--bg-secondary', '#0f0f23');
      root.style.setProperty('--bg-tertiary', '#151030');
      root.style.setProperty('--text-primary', '#ffffff');
      root.style.setProperty('--text-secondary', '#aaa6c3');
    } else {
      root.style.setProperty('--bg-primary', '#f8fafc');
      root.style.setProperty('--bg-secondary', '#e2e8f0');
      root.style.setProperty('--bg-tertiary', '#cbd5e1');
      root.style.setProperty('--text-primary', '#1a1a1a');
      root.style.setProperty('--text-secondary', '#64748b');
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const themeClasses = {
    // Background classes
    bgPrimary: isDarkMode ? 'bg-primary' : 'bg-slate-50',
    bgSecondary: isDarkMode ? 'bg-secondary' : 'bg-slate-200',
    bgTertiary: isDarkMode ? 'bg-tertiary' : 'bg-slate-300',
    
    // Text classes
    textPrimary: isDarkMode ? 'text-white' : 'text-gray-900',
    textSecondary: isDarkMode ? 'text-secondary' : 'text-slate-600',
    
    // Card classes
    cardGradient: isDarkMode ? 'black-gradient' : 'bg-white shadow-lg',
    
    // Navigation
    navbarBg: isDarkMode ? 'bg-primary' : 'bg-white/90 backdrop-blur-sm',
  };

  return (
    <ThemeContext.Provider value={{ 
      isDarkMode, 
      toggleTheme, 
      themeClasses 
    }}>
      {children}
    </ThemeContext.Provider>
  );
};