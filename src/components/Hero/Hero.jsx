import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Typed from 'typed.js';
import { FaChevronDown, FaCode, FaFileDownload, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import AnimatedCounter from '../AnimatedCounter/AnimatedCounter';
import CanvasParticles from './CanvasParticles';
import avatarPlaceholder from '../../assets/avatar-placeholder.png';
import resumePdf from '../ResumeCTA/Jegajith-S_Resume.pdf';
import './Hero.css';

const Hero = () => {
  const typedEl = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedEl.current, {
      strings: [
        'a Full Stack Developer',
        'a Java Developer',
        'a GenAI Developer',
        'a Software Engineer'
      ],
      typeSpeed: 60,
      backSpeed: 40,
      backDelay: 2000,
      loop: true,
      showCursor: true,
      cursorChar: '|'
    });

    return () => {
      typed.destroy();
    };
  }, []);

  const handleScrollToSection = (targetId) => {
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Jegajith_S_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const techPills = [
    'Java', 'Spring Boot', 'ReactJS', 'MySQL', 
    'LangChain', 'LangGraph', 'LLMs', 'RAG', 'Azure'
  ];

  return (
    <section id="home" className="hero-section">
      <CanvasParticles />
      
      {/* Background radial glows */}
      <div className="hero-radial-glow"></div>

      <div className="hero-container container">
        {/* Left Column (55%): Clear text entrance immediately */}
        <motion.div 
          className="hero-content-left"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          {/* Name & Title */}
          <h1 className="hero-name-flat">
            <span className="hero-intro-inline">Hi, I'm</span>
            <span className="hero-name-first">Jegajith</span>
            <span className="hero-name-last">S</span>
          </h1>
          <h2 className="hero-subtitle-flat">AI & Full Stack Developer</h2>

          {/* Certification Row (Directly below Title) */}
          <div className="hero-badges-row">
            <span className="badge glass-badge">🎓 BE CSE Graduate 2025</span>
            <span className="badge glass-badge">💼 AI Intern</span>
            <span className="badge glass-badge">☁️ AZ-900 Certified</span>
          </div>

          {/* Typed Animation (Below Certifications) */}
          <div className="hero-typing-flat">
            <span className="static-text">I am </span>
            <span ref={typedEl} className="typed-text"></span>
          </div>

          {/* Description */}
          <p className="hero-description-flat">
            AI & Full Stack Developer with experience building intelligent applications, 
            conversational AI systems, and scalable web solutions using Java, Spring Boot, 
            ReactJS, LangChain, LangGraph, RAG, and Microsoft Azure.
          </p>

          {/* Technology Pills */}
          <div className="hero-tech-pills">
            {techPills.map((tech) => (
              <span key={tech} className="tech-pill glass-badge">{tech}</span>
            ))}
          </div>

          {/* Action Buttons Group */}
          <div className="buttons-group-flat">
            <button 
              className="btn btn-primary-blue"
              onClick={() => handleScrollToSection('projects')}
            >
              View Projects
            </button>
            <button 
              className="btn btn-outlined-flat"
              onClick={() => handleScrollToSection('contact')}
            >
              Contact Me
            </button>
            <button 
              className="btn btn-outlined-flat"
              onClick={handleDownloadResume}
            >
              <FaFileDownload size={13} style={{ marginRight: '4px' }} />
              Download Resume
            </button>
          </div>

          {/* Statistics Tags Row */}
          <div className="stats-row-flat">
            <div className="compact-badge-card">
              <span className="counter-val">
                <AnimatedCounter end={6} suffix=" Months" />
              </span>
              <span className="counter-lbl">AI Internship</span>
            </div>
            <div className="compact-badge-card">
              <span className="counter-val">
                <AnimatedCounter end={4} suffix="+" />
              </span>
              <span className="counter-lbl">Projects</span>
            </div>
            <div className="compact-badge-card">
              <span className="counter-val">AZ-900</span>
              <span className="counter-lbl">Certified</span>
            </div>
            <div className="compact-badge-card">
              <span className="counter-val">2025</span>
              <span className="counter-lbl">Graduate</span>
            </div>
          </div>


        </motion.div>

        {/* Right Column (45%): Image enters softer with delay and blur fade to keep focus on text */}
        <motion.div 
          className="hero-content-right"
          initial={{ opacity: 0, filter: 'blur(8px)', scale: 0.98 }}
          animate={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          transition={{ duration: 1, delay: 0.5, ease: 'easeOut' }}
        >
          <div className="circular-portrait-container">
            <div className="portrait-circle-card">
              <img 
                src={avatarPlaceholder} 
                alt="Jegajith S Portrait" 
                className="portrait-circle-img" 
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Down Indicator */}
      <div 
        className="scroll-indicator-container"
        onClick={() => handleScrollToSection('about')}
        aria-label="Scroll Down to About Section"
      >
        <span className="scroll-mouse">
          <span className="scroll-wheel"></span>
        </span>
        <FaChevronDown className="scroll-arrow" />
      </div>
    </section>
  );
};

export default Hero;
