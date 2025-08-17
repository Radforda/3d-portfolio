import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemedLayout = ({ children }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className={`
      relative z-0 transition-colors duration-500
      ${isDarkMode ? 'bg-primary' : 'bg-slate-50'}
    `}>
      {children}
    </div>
  );
};

export const ThemedHeroSection = ({ children }) => {
  const { isDarkMode } = useTheme();
  
  return (
    <div className={`
      relative transition-all duration-500 bg-cover bg-no-repeat bg-center
      ${isDarkMode ? 'bg-hero-pattern' : 'bg-hero-pattern-light'}
    `}>
      {children}
      {/* Gradient fade overlay */}
      <div 
        className={`
          absolute bottom-0 left-0 right-0 h-32 pointer-events-none
          ${isDarkMode 
            ? 'bg-gradient-to-t from-primary via-primary/80 to-transparent' 
            : 'bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent'
          }
        `}
      />
    </div>
  );
};

export default ThemedLayout;