import React from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { testimonials } from "../constants";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeStyles } from "../utils/themeStyles";

const FeedbackCard = ({
  index,
  testimonial,
  name,
  designation,
  company,
  image,
  isDarkMode,
  themeStyles,
}) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.5, 0.75)}
    className={`${themeStyles.cardGradientWrapper} ${themeStyles.cardGradientPadding} rounded-3xl xs:w-[320px] w-full`}
  >
    <div className={`${themeStyles.cardBg} p-10 rounded-3xl h-full`}>
    <p className={`${themeStyles.textPrimary} font-black text-[48px]`}>"</p>

    <div className='mt-1'>
      <p className={`${themeStyles.textPrimary} tracking-wider text-[18px]`}>{testimonial}</p>

      <div className='mt-7 flex justify-between items-center gap-1'>
        <div className='flex-1 flex flex-col'>
          <p className={`${themeStyles.textPrimary} font-medium text-[16px]`}>
            <span className='blue-text-gradient'>@</span> {name}
          </p>
          <p className={`mt-1 ${themeStyles.textSecondary} text-[12px]`}>
            {designation} of {company}
          </p>
        </div>

        <img
          src={image}
          alt={`feedback_by-${name}`}
          className='w-10 h-10 rounded-full object-cover'
        />
      </div>
    </div>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  const { isDarkMode } = useTheme();
  const themeStyles = getThemeStyles(isDarkMode);
  
  return (
    <div className={`mt-12 ${isDarkMode ? 'bg-black-100' : 'bg-gray-100'} rounded-[20px]`}>
      <div
        className={`${themeStyles.bgTertiary} rounded-2xl ${styles.padding} min-h-[300px]`}
      >
        <motion.div variants={textVariant()}>
          <p className={themeStyles.sectionSubText}>What others say</p>
          <h2 className={themeStyles.sectionHeadText}>Testimonials.</h2>
        </motion.div>
      </div>
      <div className={`-mt-20 pb-14 ${styles.paddingX} flex flex-wrap gap-7`}>
        {testimonials.map((testimonial, index) => (
          <FeedbackCard 
            key={testimonial.name} 
            index={index} 
            {...testimonial}
            isDarkMode={isDarkMode}
            themeStyles={themeStyles}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
