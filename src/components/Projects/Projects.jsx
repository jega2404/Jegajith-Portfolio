import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCheck, FaEye, FaTimes, FaCalendarCheck } from 'react-icons/fa';
import AnimatedCounter from '../AnimatedCounter/AnimatedCounter';
import studentPortalImg from '../../assets/project-images/student_portal.png';
import ecommerceImg from '../../assets/project-images/e_commerce.png';
import hospitalChatbotImg from '../../assets/project-images/hospital_chatbot.png';
import voiceAssistantImg from '../../assets/project-images/voice_assistant.png';
import './Projects.css';

const Projects = () => {
  const [activeTab, setActiveTab] = useState('academic');
  const [selectedProject, setSelectedProject] = useState(null);

  const stats = [
    { label: 'Major Projects', value: 4 },
    { label: 'Academic Projects', value: 2 },
    { label: 'AI Internship Projects', value: 2 },
    { label: 'Internship Experience', value: 6, suffix: ' Months' }
  ];

  const highlights = [
    'Built Full Stack Applications',
    'Developed AI Chatbot Solutions',
    'Implemented RAG Architectures',
    'Worked With LangChain & LangGraph',
    'Completed 6-Month AI Internship'
  ];

  const projectsData = [
    // Academic Projects
    {
      id: 'student-portal',
      title: 'Student Assistance Portal',
      category: 'academic',
      image: studentPortalImg,
      tech: ['ReactJS', 'Spring Boot', 'MySQL'],
      description: 'Developed a centralized student support platform enabling students to access academic resources, announcements, notifications, and student services through a unified web application.',
      features: [
        'Student Authentication & Role Access',
        'Academic Resource Management (uploads/downloads)',
        'Real-time Notifications System',
        'Interactive Student Dashboard'
      ],
      github: 'https://github.com/jega2404/StudentPortal',
      detailedDesc: 'The Student Assistance Portal solves administrative friction in colleges. Built using Spring Boot on the backend, it exposes secure REST APIs for student resources. On the frontend, a responsive React web interface renders announcements, dashboard charts, and document management systems. Database state is managed in MySQL using Hibernate JPA.'
    },
    {
      id: 'e-commerce',
      title: 'Online Shopping System',
      category: 'academic',
      image: ecommerceImg,
      tech: ['ReactJS', 'Spring Boot', 'MySQL'],
      description: 'Developed a full-stack e-commerce application with secure authentication, product catalog management, shopping cart functionality, and order processing.',
      features: [
        'Secure JWT User Authentication',
        'Dynamic Product Catalog & Filters',
        'Interactive Shopping Cart Management',
        'Order History & Processing'
      ],
      github: 'https://github.com/jega2404/Online-Shopping-System',
      detailedDesc: 'An e-commerce prototype that handles high-traffic load. Spring Security with JWT handles stateless session authentication. The application features transactional consistency in MySQL to prevent checkout anomalies. The React frontend implements state tracking for shopping carts and handles checkout flows gracefully.'
    },
    // AI Internship Projects
    {
      id: 'hospital-chatbot',
      title: 'Hospital Avatar Chatbot',
      category: 'internship',
      image: hospitalChatbotImg,
      badge: 'Featured AI Project',
      tech: ['LangChain', 'LangGraph', 'LLMs', 'RAG', 'Vector Database'],
      description: 'Developed an AI-powered healthcare assistant capable of answering patient queries through conversational AI and Retrieval-Augmented Generation techniques.',
      features: [
        'Medical Information Retrieval',
        'Context-Aware Conversations',
        'Multi-stage RAG Pipeline',
        'LLM Integration (LLaMA/OpenAI)',
        'Intelligent Query Handling via LangGraph'
      ],
      detailedDesc: 'Developed during my AI Internship at TRBHI Inc. This assistant uses LangGraph to orchestrate query routing state-machines (RAG search vs direct QA). Patient prompts are evaluated, checked against a curated medical knowledge base stored in a Vector Database, and fed into an LLM using prompt templates. The conversational memory allows context-aware healthcare advice (with medical disclaimers).'
    },
    {
      id: 'voice-assistant',
      title: 'General Voice Assistant',
      category: 'internship',
      image: voiceAssistantImg,
      tech: ['Python', 'Speech Recognition', 'LLMs'],
      description: 'Built an intelligent voice assistant capable of understanding voice commands, generating AI-driven responses, and performing automation tasks.',
      features: [
        'Real-time Speech-to-Text Conversion',
        'Voice Command Parsing',
        'AI Response Generation (Local/API LLMs)',
        'Task Automation & System Automation'
      ],
      detailedDesc: 'Developed during my AI Internship at TRBHI Inc. This assistant utilizes Python SpeechRecognition for audio-to-text processing. Natural language analysis is routed to an LLM to generate actions and synthesizes answers using Text-to-Speech libraries. It handles voice-triggered automations like fetching web information, launching workspace apps, and summarizing text files.'
    }
  ];

  const filteredProjects = projectsData.filter(p => p.category === activeTab);

  return (
    <section id="projects" className="projects-section section-padding">
      <div className="glow-orb glow-orb-secondary" style={{ top: '15%', left: '10%' }}></div>
      <div className="glow-orb glow-orb-primary" style={{ bottom: '20%', right: '5%' }}></div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Portfolio</span>
          <h2 className="section-title">Projects</h2>
        </div>

        {/* Project Statistics Header */}
        <div className="projects-stats-grid">
          {stats.map((stat, idx) => (
            <div className="project-stat-card glass-card" key={idx}>
              <h3 className="project-stat-value">
                <AnimatedCounter end={stat.value} suffix={stat.suffix || ''} />
              </h3>
              <p className="project-stat-label">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Highlights Section */}
        <div className="projects-highlights-wrapper">
          <h3 className="highlights-title">Highlights</h3>
          <div className="highlights-flex">
            {highlights.map((high, idx) => (
              <div className="highlight-item" key={idx}>
                <span className="highlight-check">
                  <FaCheck size={10} />
                </span>
                <span className="highlight-text">{high}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="projects-tabs">
          <button
            className={`tab-btn ${activeTab === 'academic' ? 'active' : ''}`}
            onClick={() => setActiveTab('academic')}
          >
            Academic Projects
            {activeTab === 'academic' && (
              <motion.div className="active-tab-indicator" layoutId="activeTab" />
            )}
          </button>
          <button
            className={`tab-btn ${activeTab === 'internship' ? 'active' : ''}`}
            onClick={() => setActiveTab('internship')}
          >
            AI Internship Projects
            {activeTab === 'internship' && (
              <motion.div className="active-tab-indicator" layoutId="activeTab" />
            )}
          </button>
        </div>

        {/* Projects Cards Grid */}
        <motion.div 
          className="projects-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                className="project-card glass-card"
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
              >
                {/* Card Content - Text Only Layout */}
                <div className="project-info-box">
                  {/* Inline Badges/Tags */}
                  {(project.badge || project.category === 'internship') && (
                    <div className="project-badge-row" style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '0.2rem' }}>
                      {project.badge && (
                        <span className="featured-badge-inline" style={{
                          background: 'var(--grad-primary)',
                          color: 'white',
                          padding: '0.2rem 0.6rem',
                          fontSize: '0.7rem',
                          fontWeight: 700,
                          borderRadius: 'var(--radius-sm)'
                        }}>{project.badge}</span>
                      )}
                      {project.category === 'internship' && (
                        <span className="intern-tag-inline" style={{
                          background: 'rgba(56, 189, 248, 0.1)',
                          border: '1px solid rgba(56, 189, 248, 0.2)',
                          color: 'var(--primary)',
                          padding: '0.2rem 0.6rem',
                          fontSize: '0.7rem',
                          fontWeight: 600,
                          borderRadius: 'var(--radius-sm)'
                        }}>AI Internship Project</span>
                      )}
                    </div>
                  )}

                  <h3 className="project-card-title">{project.title}</h3>
                  
                  {/* Tech stack badges */}
                  <div className="project-tech-badges">
                    {project.tech.map((t, index) => (
                      <span key={index} className="tech-badge">{t}</span>
                    ))}
                  </div>

                  <p className="project-card-desc">{project.description}</p>

                  {/* Bulleted Features */}
                  <div className="project-card-features">
                    <span className="features-label">Key Features:</span>
                    <ul className="project-features-list">
                      {project.features.map((feature, fIdx) => (
                        <li key={fIdx}>
                          <span className="feature-dot">•</span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="project-actions">
                    {project.github && (
                      <a href={project.github} className="btn btn-secondary card-btn" target="_blank" rel="noreferrer" style={{ width: '100%' }}>
                        <FaGithub />
                        Repo
                      </a>
                    )}
                    {project.category === 'internship' && (
                      <button 
                        className="btn btn-primary card-btn" 
                        onClick={() => setSelectedProject(project)}
                        style={{ width: '100%' }}
                      >
                        <FaEye />
                        View Details
                      </button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Detailed Modal Popup (recruiter wower) */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div 
              className="modal-overlay"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div 
                className="modal-container glass-card"
                initial={{ scale: 0.9, y: 30, opacity: 0 }}
                animate={{ scale: 1, y: 0, opacity: 1 }}
                exit={{ scale: 0.9, y: 30, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Close Button */}
                <button 
                  className="modal-close-btn" 
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close details modal"
                >
                  <FaTimes size={20} />
                </button>

                {/* Modal Header (Text-Only Themed Banner) */}
                <div className="modal-header-text-only" style={{
                  padding: '3rem 2.5rem 1.5rem',
                  borderBottom: '1px solid var(--border-glass)',
                  background: 'linear-gradient(135deg, rgba(30, 41, 59, 0.45) 0%, rgba(15, 23, 42, 0.75) 100%)'
                }}>
                  <h2 className="modal-project-title-inline" style={{
                    fontSize: '1.8rem',
                    fontWeight: 900,
                    color: 'white',
                    margin: 0
                  }}>{selectedProject.title}</h2>
                </div>

                <div className="modal-body">
                  <div className="modal-meta">
                    <span className="badge">AI Internship Project</span>
                    <span className="badge badge-secondary">TRBHI Inc</span>
                  </div>

                  <div className="modal-section">
                    <h3>Architecture Summary</h3>
                    <p className="modal-text">{selectedProject.detailedDesc}</p>
                  </div>

                  <div className="modal-section">
                    <h3>Key Features & Specifications</h3>
                    <ul className="modal-features-list">
                      {selectedProject.features.map((feature, fIdx) => (
                        <li key={fIdx}>
                          <span className="check-icon"><FaCheck size={12} /></span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="modal-section">
                    <h3>Technologies Employed</h3>
                    <div className="project-tech-badges">
                      {selectedProject.tech.map((t, index) => (
                        <span key={index} className="tech-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;
