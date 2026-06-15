import React, { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import LoadingScreen from './components/LoadingScreen/LoadingScreen';
import Navbar from './components/Navbar/Navbar';
import Hero from './components/Hero/Hero';
import TechStackMarquee from './components/TechStackMarquee/TechStackMarquee';
import About from './components/About/About';
import WhatIBring from './components/WhatIBring/WhatIBring';
import Skills from './components/Skills/Skills';
import Experience from './components/Experience/Experience';
import Projects from './components/Projects/Projects';
import Certifications from './components/Certifications/Certifications';
import Education from './components/Education/Education';
import ResumeCTA from './components/ResumeCTA/ResumeCTA';
import Contact from './components/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  const handleLoadingComplete = () => {
    setIsLoading(false);
  };

  return (
    <div className="app-container">
      {/* Loading Screen Overlay */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {/* Main Portfolio Layout */}
      {!isLoading && (
        <div className="content-wrapper">
          <Navbar />
          <main>
            <Hero />
            <TechStackMarquee />
            <About />
            <WhatIBring />
            <Skills />
            <Experience />
            <Projects />
            <Certifications />
            <Education />
            <ResumeCTA />
            <Contact />
          </main>
          <Footer />
        </div>
      )}
    </div>
  );
}

export default App;
