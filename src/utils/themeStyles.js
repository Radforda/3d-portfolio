// Theme-aware styles that provide good contrast in both light and dark modes
export const getThemeStyles = (isDarkMode) => ({
  paddingX: "sm:px-16 px-6",
  paddingY: "sm:py-16 py-6", 
  padding: "sm:px-16 px-6 sm:py-16 py-10",

  // Hero section styles
  heroHeadText: `font-black lg:text-[80px] sm:text-[60px] xs:text-[50px] text-[40px] lg:leading-[98px] mt-2 ${
    isDarkMode ? 'text-white' : 'text-gray-900'
  }`,
  heroSubText: `font-medium lg:text-[30px] sm:text-[26px] xs:text-[20px] text-[16px] lg:leading-[40px] ${
    isDarkMode ? 'text-[#dfd9ff]' : 'text-gray-700'
  }`,

  // Section heading styles with high contrast
  sectionHeadText: `font-black md:text-[60px] sm:text-[50px] xs:text-[40px] text-[30px] ${
    isDarkMode ? 'text-white' : 'text-gray-900'
  }`,
  sectionSubText: `sm:text-[18px] text-[14px] uppercase tracking-wider font-semibold ${
    isDarkMode ? 'text-secondary' : 'text-gray-800'
  }`,

  // Text content styles
  textPrimary: isDarkMode ? 'text-white' : 'text-gray-900',
  textSecondary: isDarkMode ? 'text-secondary' : 'text-gray-700',
  textMuted: isDarkMode ? 'text-gray-400' : 'text-gray-600',

  // Background styles
  bgPrimary: isDarkMode ? 'bg-primary' : 'bg-slate-50',
  bgSecondary: isDarkMode ? 'bg-secondary' : 'bg-white',
  bgTertiary: isDarkMode ? 'bg-tertiary' : 'bg-gray-100',
  
  // Card styles
  cardBg: isDarkMode ? 'bg-tertiary' : 'bg-white',
  cardShadow: isDarkMode ? 'shadow-card' : 'shadow-xl',
  cardBorder: isDarkMode ? '' : 'border border-gray-200',
  
  // Gradient border styles (like About section)
  cardGradientWrapper: isDarkMode 
    ? 'gradient-border-dark shadow-card' 
    : 'gradient-border shadow-xl',
  cardGradientPadding: 'p-5',
});