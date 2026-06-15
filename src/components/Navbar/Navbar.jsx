import React, { useState, useEffect } from 'react';
import { HiMenu, HiX } from 'react-icons/hi';
import { FaFileDownload, FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import resumePdf from '../ResumeCTA/Jegajith-S_Resume.pdf';
import './Navbar.css';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const navItems = [
    { label: 'Home', target: 'home' },
    { label: 'About', target: 'about' },
    { label: 'Skills', target: 'skills' },
    { label: 'Experience', target: 'experience' },
    { label: 'Projects', target: 'projects' },
    { label: 'Certifications', target: 'certifications' },
    { label: 'Contact', target: 'contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Intersection Observer for highlighting the active section
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '-40% 0px -40% 0px', // Trigger when section occupies the central part of viewport
      threshold: 0
    };

    const handleIntersection = (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(handleIntersection, observerOptions);

    navItems.forEach((item) => {
      const element = document.getElementById(item.target);
      if (element) observer.observe(element);
    });

    return () => {
      navItems.forEach((item) => {
        const element = document.getElementById(item.target);
        if (element) observer.unobserve(element);
      });
    };
  }, []);

  const handleNavClick = (e, targetId) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.getElementById(targetId);
    if (element) {
      const offset = 80; // height of header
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

  return (
    <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-container container">
        {/* Left Side: Logo */}
        <div className="navbar-logo" onClick={(e) => handleNavClick(e, 'home')}>
          <span className="logo-text">JS</span>
        </div>

        {/* Center: Navigation Links */}
        <ul className={`navbar-links ${isMobileMenuOpen ? 'mobile-active' : ''}`}>
          {navItems.map((item) => (
            <li key={item.target} className="nav-item">
              <a
                href={`#${item.target}`}
                className={`nav-link ${activeSection === item.target ? 'active' : ''}`}
                onClick={(e) => handleNavClick(e, item.target)}
              >
                {item.label}
                {activeSection === item.target && <span className="nav-indicator"></span>}
              </a>
            </li>
          ))}
          {/* Mobile-only Resume Button */}
          <li className="mobile-resume-btn">
            <button className="btn btn-primary" onClick={handleDownloadResume}>
              <FaFileDownload size={16} />
              Resume
            </button>
          </li>
        </ul>

        {/* Right Side: Desktop Resume Button & Hamburger Menu */}
        <div className="navbar-actions">
          <button className="btn btn-secondary resume-btn-desktop" onClick={handleDownloadResume}>
            <FaFileDownload size={14} />
            Resume
          </button>

          {/* Social Icons in Navbar after Resume */}
          <div className="navbar-socials-group">
            <a href="https://github.com/jega2404" target="_blank" rel="noreferrer" className="navbar-social-icon" aria-label="GitHub">
              <FaGithub />
            </a>
            <a href="https://www.linkedin.com/in/jegajith-s-307a6b23b/" target="_blank" rel="noreferrer" className="navbar-social-icon" aria-label="LinkedIn">
              <FaLinkedin />
            </a>
            <a href="mailto:Jegajith2004@gmail.com" className="navbar-social-icon" aria-label="Email">
              <FaEnvelope />
            </a>
          </div>

          <button
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {isMobileMenuOpen ? <HiX size={26} /> : <HiMenu size={26} />}
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
