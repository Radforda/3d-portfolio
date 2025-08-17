import React from "react";
import Tilt from "react-tilt";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeStyles } from "../utils/themeStyles";

const ServiceCard = ({ index, title, icon, isDarkMode, themeStyles }) => (
  <Tilt className='xs:w-[250px] w-full'>
    <motion.div
      variants={fadeIn("right", "spring", index * 0.5, 0.75)}
      options={{
        max: 45,
        scale: 1,
        speed: 450,
      }}
      className={`w-full ${themeStyles.cardGradientWrapper} ${themeStyles.cardGradientPadding} min-h-[280px] flex justify-evenly items-center flex-col`}
    >
      <img
        src={icon}
        alt='web-development'
        className='w-16 h-16 object-contain'
      />

      <h3 className={`${isDarkMode ? 'text-white' : 'text-gray-900'} text-[20px] font-bold text-center`}>
        {title}
      </h3>
    </motion.div>
  </Tilt>
);

const About = () => {
  const { isDarkMode } = useTheme();
  const themeStyles = getThemeStyles(isDarkMode);
  
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={themeStyles.sectionSubText}>Introduction</p>
        <h2 className={themeStyles.sectionHeadText}>Overview.</h2>
      </motion.div>

      <motion.p
        variants={fadeIn("", "", 0.1, 1)}
        className={`mt-4 ${themeStyles.textSecondary} text-[17px] max-w-3xl leading-[30px]`}
      >
        I'm a versatile software engineer with 4+ years of experience developing 
        interactive educational simulations and full-stack web applications. 
        My expertise spans JavaScript, TypeScript, React, Vue.js, and emerging 
        technologies like Three.js and PlayCanvas. I've contributed to K-12 
        educational tools, healthcare applications, and product innovation 
        across diverse industries. I excel at collaborating with cross-functional 
        teams, automating workflows with AWS, and transforming complex ideas 
        into user-friendly digital experiences. Let's build something amazing together!
      </motion.p>

      <div className='mt-20 flex flex-wrap gap-10'>
        {services.map((service, index) => (
          <ServiceCard 
            key={service.title} 
            index={index} 
            {...service} 
            isDarkMode={isDarkMode}
            themeStyles={themeStyles}
          />
        ))}
      </div>
    </>
  );
};

export default SectionWrapper(About, "about");
