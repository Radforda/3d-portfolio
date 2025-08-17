import React from 'react';
import { useTheme } from '../contexts/ThemeContext';

const ThemeToggle = () => {
  const { isDarkMode, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      className={`
        relative w-12 h-6 rounded-full transition-colors duration-300 ease-in-out
        ${isDarkMode ? 'bg-gray-600' : 'bg-gradient-to-r from-blue-400 to-purple-500'}
        focus:outline-none focus:ring-2 ${isDarkMode ? 'focus:ring-purple-500' : 'focus:ring-blue-400'} focus:ring-offset-2
      `}
      aria-label="Toggle theme"
    >
      <div
        className={`
          absolute top-0.5 left-0.5 w-5 h-5 rounded-full transition-transform duration-300 ease-in-out
          ${isDarkMode ? 'translate-x-6 bg-purple-500' : 'translate-x-0 bg-white shadow-md'}
        `}
      >
        <div className="flex items-center justify-center w-full h-full text-xs">
          {isDarkMode ? '🌙' : '☀️'}
        </div>
      </div>
    </button>
  );
};

export default ThemeToggle;