import { BrowserRouter } from "react-router-dom";

import { About, Contact, Experience, Feedbacks, Hero, Navbar, Tech, Works, StarsCanvas } from "./components";
import { ThemeProvider } from "./contexts/ThemeContext";
import ThemedLayout, { ThemedHeroSection } from "./components/ThemedLayout";

const App = () => {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ThemedLayout>
          <ThemedHeroSection>
            <Navbar />
            <Hero />
          </ThemedHeroSection>
          <About />
          <Experience />
          <Tech />
          <Works />
          <Feedbacks />
          <div className='relative z-0'>
            <Contact />
            <StarsCanvas />
          </div>
        </ThemedLayout>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
