import React from 'react';
import { motion } from 'framer-motion';
import { FaFileDownload, FaHandshake } from 'react-icons/fa';
import resumePdf from './Jegajith-S_Resume.pdf';
import './ResumeCTA.css';

const ResumeCTA = () => {
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumePdf;
    link.download = 'Jegajith_S_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section className="resume-cta-section section-padding">
      <div className="container">
        <motion.div 
          className="resume-cta-card glass-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
        >
          {/* Animated Background Blobs inside the card */}
          <div className="cta-glow-blob cta-glow-primary"></div>
          <div className="cta-glow-blob cta-glow-secondary"></div>

          <div className="resume-cta-content">
            <div className="cta-icon-badge">
              <FaHandshake size={28} />
            </div>
            
            <h2 className="cta-heading text-gradient-white">Interested in Working Together?</h2>
            
            <p className="cta-text">
              Let's build intelligent software solutions and AI-powered applications. 
              I am seeking software engineering opportunities and am ready to contribute.
            </p>

            <motion.button 
              className="btn btn-primary cta-btn"
              onClick={handleDownloadResume}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.98 }}
            >
              <FaFileDownload />
              Download Resume
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ResumeCTA;
