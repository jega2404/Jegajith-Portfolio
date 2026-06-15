import React from 'react';
import { FaChevronUp } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="footer-container container">
        {/* Bottom Section */}
        <div className="footer-bottom">
          <div className="footer-tagline-copyright">
            <p className="footer-copyright">
              &copy; {new Date().getFullYear()} Jegajith S. All Rights Reserved.
            </p>
            <p className="footer-tagline">
              Building Intelligent Software Solutions Through AI & Full Stack Development
            </p>
          </div>

          {/* Back To Top Button */}
          <button 
            className="btn btn-secondary scroll-top-btn" 
            onClick={handleScrollToTop}
            aria-label="Scroll back to top of page"
          >
            Back To Top
            <FaChevronUp className="top-arrow" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

