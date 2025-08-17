import { motion } from "framer-motion";

import { styles } from "../styles";
import { ComputersCanvas } from "./canvas";
import { useTheme } from "../contexts/ThemeContext";
import { getThemeStyles } from "../utils/themeStyles";

const Hero = () => {
  const { isDarkMode } = useTheme();
  const themeStyles = getThemeStyles(isDarkMode);
  
  return (
    <section className={`relative w-full h-screen mx-auto`}>
      <div
        className={`absolute inset-0 top-[120px]  max-w-7xl mx-auto ${styles.paddingX} flex flex-row items-start gap-5`}
      >
        <div className='flex flex-col justify-center items-center mt-5'>
          <div className={`w-5 h-5 rounded-full ${isDarkMode ? 'bg-[#915EFF]' : 'blue-purple-gradient'}`} />
          <div className={`w-1 sm:h-80 h-40 ${isDarkMode ? 'violet-gradient' : 'blue-purple-gradient'}`} />
        </div>

        <div>
          <h1 className={themeStyles.heroHeadText}>
            Hi, I'm <span className={isDarkMode ? 'text-[#915EFF]' : 'blue-purple-text-gradient'}>Andrea</span>
          </h1>
          <p className={`${themeStyles.heroSubText} mt-2`}>
            I develop interactive educational <br className='sm:block hidden' />
            simulations and engaging learning tools
          </p>
        </div>
      </div>

      <ComputersCanvas />

      <div className='absolute xs:bottom-10 bottom-32 w-full flex justify-center items-center'>
        <a href='#about'>
          <div className='w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2'>
            <motion.div
              animate={{
                y: [0, 24, 0],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className='w-3 h-3 rounded-full bg-secondary mb-1'
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
