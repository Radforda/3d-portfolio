import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { motion } from "framer-motion";

import "react-vertical-timeline-component/style.min.css";

import { styles } from "../styles";
import { experiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant } from "../utils/motion";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeStyles } from "../utils/themeStyles";

const ExperienceCard = ({ experience, isDarkMode, themeStyles }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: isDarkMode 
          ? "#1d1836" 
          : "linear-gradient(135deg, #4A90E2 0%, #915EFF 50%, #bf61ff 100%)",
        color: isDarkMode ? "#fff" : "#1a1a1a",
        boxShadow: isDarkMode ? "0 3px 0 #232631" : "0 3px 0 #e2e8f0",
        border: "none",
        padding: isDarkMode ? "1rem" : "1px",
        borderRadius: "20px",
      }}
      className={isDarkMode ? "" : ""}
      contentArrowStyle={{ 
        borderRight: isDarkMode ? "7px solid #232631" : "7px solid #4A90E2" 
      }}
      date={experience.date}
      iconStyle={{ 
        background: isDarkMode ? experience.iconBg : '#f8fafc',
        border: isDarkMode ? 'none' : '2px solid #e2e8f0'
      }}
      icon={
        <div className='flex justify-center items-center w-full h-full'>
          <img
            src={experience.icon}
            alt={experience.company_name}
            className='w-[60%] h-[60%] object-contain'
          />
        </div>
      }
    >
      {isDarkMode ? (
        // Dark mode content (no wrapper needed)
        <>
          <div>
            <h3 className="text-white text-[24px] font-bold">
              {experience.title}
            </h3>
            <p
              className="text-secondary text-[16px] font-semibold"
              style={{ margin: 0 }}
            >
              {experience.company_name}
            </p>
          </div>

          <ul className='mt-5 list-disc ml-5 space-y-2'>
            {experience.points.map((point, index) => (
              <li
                key={`experience-point-${index}`}
                className="text-white-100 text-[14px] pl-1 tracking-wider"
              >
                {point}
              </li>
            ))}
          </ul>
        </>
      ) : (
        // Light mode content with white background wrapper
        <div className="bg-white rounded-[19px] p-4 h-full">
          <div>
            <h3 className="text-gray-900 text-[24px] font-bold">
              {experience.title}
            </h3>
            <p
              className="text-gray-600 text-[16px] font-semibold"
              style={{ margin: 0 }}
            >
              {experience.company_name}
            </p>
          </div>

          <ul className='mt-5 list-disc ml-5 space-y-2'>
            {experience.points.map((point, index) => (
              <li
                key={`experience-point-${index}`}
                className="text-gray-700 text-[14px] pl-1 tracking-wider"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      )}
    </VerticalTimelineElement>
  );
};

const Experience = () => {
  const { isDarkMode } = useTheme();
  const themeStyles = getThemeStyles(isDarkMode);
  
  return (
    <>
      <motion.div variants={textVariant()}>
        <p className={`${themeStyles.sectionSubText} text-center`}>
          What I have done so far
        </p>
        <h2 className={`${themeStyles.sectionHeadText} text-center`}>
          Work Experience.
        </h2>
      </motion.div>

      <div className='mt-20 flex flex-col'>
        <VerticalTimeline className={!isDarkMode ? 'gradient-timeline' : ''}>
          {experiences.map((experience, index) => (
            <ExperienceCard
              key={`experience-${index}`}
              experience={experience}
              isDarkMode={isDarkMode}
              themeStyles={themeStyles}
            />
          ))}
        </VerticalTimeline>
      </div>
    </>
  );
};

export default SectionWrapper(Experience, "work");
