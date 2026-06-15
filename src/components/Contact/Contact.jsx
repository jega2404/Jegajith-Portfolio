import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaEnvelope, FaLinkedin, FaGithub, FaMapMarkerAlt, 
  FaCheckCircle, FaPaperPlane, FaBriefcase, FaExclamationCircle 
} from 'react-icons/fa';
import './Contact.css';

const Contact = () => {
  const openRoles = [
    'Software Engineer Roles',
    'Java Developer Roles',
    'Full Stack Developer Roles',
    'AI Engineer Roles'
  ];

  return (
    <section id="contact" className="contact-section section-padding">
      <div className="glow-orb glow-orb-secondary" style={{ top: '40%', left: '5%' }}></div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Contact Me</h2>
        </div>

        <div className="contact-grid-centered">
          {/* Contact Info & Checklist */}
          <motion.div 
            className="contact-info-column"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
          >
            {/* Info Cards */}
            <div className="info-cards-list">
              <div className="info-card glass-card">
                <span className="info-card-icon"><FaMapMarkerAlt /></span>
                <div className="info-card-text">
                  <h4>Location</h4>
                  <p>Tamil Nadu, India</p>
                </div>
              </div>

              <div className="info-card glass-card">
                <span className="info-card-icon"><FaEnvelope /></span>
                <div className="info-card-text">
                  <h4>Email</h4>
                  <a href="mailto:Jegajith2004@gmail.com">Jegajith2004@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Recruiter "Open To" Box */}
            <div className="open-roles-box glass-card">
              <div className="roles-header">
                <FaBriefcase className="roles-header-icon" />
                <h3>Currently Open To</h3>
              </div>
              <ul className="roles-checklist">
                {openRoles.map((role, idx) => (
                  <li key={idx} className="role-check-item">
                    <span className="check-icon"><FaCheckCircle /></span>
                    <span className="role-text">{role}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Social Links Panel */}
            <div className="social-links-panel glass-card">
              <h3>Professional Channels</h3>
              <div className="social-links-flex">
                <a 
                  href="https://www.linkedin.com/in/jegajith-s-307a6b23b/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-btn linkedin"
                  aria-label="Visit LinkedIn profile"
                >
                  <FaLinkedin />
                  LinkedIn
                </a>
                <a 
                  href="https://github.com/jega2404" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="social-btn github"
                  aria-label="Visit GitHub profile"
                >
                  <FaGithub />
                  GitHub
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
