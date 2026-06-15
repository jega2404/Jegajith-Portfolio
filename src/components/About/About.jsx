import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCode, FaRobot, FaCalendarCheck } from 'react-icons/fa';
import avatarPlaceholder from '../../assets/avatar-placeholder.png';
import './About.css';

const About = () => {
  const timelineData = [
    {
      year: '2021',
      title: 'Started BE CSE at SKCET',
      description: 'Began Bachelor of Engineering in Computer Science and Engineering at Sri Krishna College of Engineering and Technology, Coimbatore.',
      icon: <FaGraduationCap />
    },
    {
      year: '2025',
      title: 'Graduated from SKCET',
      description: 'Successfully graduated with strong academic standing, specializing in core computer science paradigms and web technologies.',
      icon: <FaGraduationCap />
    },
    {
      year: '2025',
      title: 'Completed Full Stack Java Training',
      description: 'Underwent comprehensive technical training in core Java, Spring Boot microservices, JPA/Hibernate, and enterprise architecture.',
      icon: <FaCode />
    },
    {
      year: '2026',
      title: 'Completed AI Internship at TRBHI Inc',
      description: '6-month intensive AI Internship building LLM agents, LangChain workflows, voice assistants, and RAG architectures.',
      icon: <FaRobot />
    },
    {
      year: '2026',
      title: 'Seeking Software Engineering Opportunities',
      description: 'Actively interviewing for full-time Software Engineer, Java Developer, and AI Developer positions.',
      icon: <FaCalendarCheck />
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="about" className="about-section section-padding">
      <div className="glow-orb glow-orb-secondary" style={{ top: '40%', right: '10%' }}></div>

      <div className="container">
        {/* Section Title */}
        <div className="section-header">
          <span className="section-subtitle">Biography</span>
          <h2 className="section-title">About Me</h2>
        </div>

        {/* Content Layout Grid */}
        <div className="about-grid">
          {/* Left: Bio Image & Card */}
          <motion.div
            className="about-image-column"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <div className="about-image-card glass-card">
              <div className="about-image-wrapper">
                <img
                  src={avatarPlaceholder}
                  alt="Jegajith S - AI & Full Stack Developer"
                  className="about-image"
                />
              </div>
              <div className="about-image-tag">
                <h4>Jegajith S</h4>
                <p>AI & Full Stack Developer</p>
              </div>
            </div>
          </motion.div>

          {/* Right: Narrative & Bio Description */}
          <motion.div
            className="about-content-column"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="about-intro-heading">
              Engineering Intelligent Solutions at the Intersection of <span className="text-gradient">Web & AI</span>
            </h3>

            <p className="about-description">
              I am a Computer Science and Engineering graduate from <strong>Sri Krishna College of Engineering and Technology (SKCET)</strong>, Coimbatore. My expertise spans Full Stack Java Development and Artificial Intelligence Engineering. I specialize in building scalable web applications, AI-powered assistants, Retrieval-Augmented Generation (RAG) systems, and intelligent automation solutions.
            </p>
            <p className="about-description">
              I completed a 6-month AI Internship at <strong>TRBHI Inc</strong>, where I worked on state-of-the-art AI chatbots, voice assistants, and enterprise AI applications using modern frameworks like LangChain and LangGraph.
            </p>

            {/* Quick Details List */}
            <div className="about-details-list">
              <div className="detail-item">
                <span className="detail-label">Location:</span>
                <span className="detail-value">Tamil Nadu, India</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Education:</span>
                <span className="detail-value">BE CSE, SKCET Coimbatore</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Interests:</span>
                <span className="detail-value">GenAI, RAG, Spring Boot, ReactJS</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Timeline Section */}
        <div className="about-timeline-wrapper">
          <div className="timeline-header">
            <h3 className="timeline-section-title">My Journey</h3>
            <p className="timeline-section-desc">A timeline of my academic milestones and professional experience.</p>
          </div>

          <motion.div
            className="timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {/* Timeline Line */}
            <div className="timeline-line"></div>

            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}
                variants={itemVariants}
              >
                <div className="timeline-dot-wrapper">
                  <div className="timeline-dot">{item.icon}</div>
                </div>
                <div className="timeline-content glass-card">
                  <span className="timeline-year">{item.year}</span>
                  <h4 className="timeline-title">{item.title}</h4>
                  <p className="timeline-desc">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
