import React from 'react';
import { motion } from 'framer-motion';
import { FaBriefcase, FaCalendarAlt, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';
import './Experience.css';

const Experience = () => {
  const experiences = [
    {
      role: 'AI Intern',
      company: 'TRBHI Inc',
      location: 'Coimbatore, India',
      duration: '6 Months',
      period: 'December 2025 – June 2026',
      responsibilities: [
        'Developed an AI-powered Avatar Chatbot enabling real-time conversational interactions using FastAPI, LangChain, LangGraph, and Large Language Models (LLMs).',
        'Integrated HeyGen Avatar Streaming and ElevenLabs Text-to-Speech services to deliver realistic avatar-based voice conversations.',
        'Designed and implemented Retrieval-Augmented Generation (RAG) pipelines using FAISS Vector Database for efficient semantic search and context-aware responses.',
        'Built scalable backend APIs with Python and FastAPI to manage AI workflows, conversation memory, and knowledge retrieval processes.',
        'Developed responsive frontend interfaces using React and TypeScript to provide seamless user experiences for AI-powered applications.',
        'Created an intelligent Voice Assistant application integrating Speech-to-Text (STT), LLM processing, and Text-to-Speech (TTS) capabilities for natural voice interactions.',
        'Collaborated with cross-functional teams to develop, test, and deploy production-ready AI solutions following modern software engineering practices.'
      ]
    }
  ];

  return (
    <section id="experience" className="experience-section section-padding">
      <div className="glow-orb glow-orb-primary" style={{ top: '30%', right: '5%' }}></div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Career Path</span>
          <h2 className="section-title">Professional Experience</h2>
        </div>

        {/* Experience Timeline Container */}
        <div className="experience-timeline">
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              className="experience-item-wrapper"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              {/* Timeline Icon Node */}
              <div className="exp-node">
                <div className="exp-icon-circle">
                  <FaBriefcase />
                </div>
              </div>

              {/* Experience Card */}
              <div className="exp-card glass-card">
                <div className="exp-card-header">
                  <div className="role-company-info">
                    <h3 className="exp-role">{exp.role}</h3>
                    <h4 className="exp-company text-gradient">{exp.company}</h4>
                  </div>

                  {/* Badges */}
                  <div className="exp-meta-badges">
                    <span className="badge">
                      <FaCalendarAlt size={12} />
                      {exp.duration} ({exp.period})
                    </span>
                    <span className="badge badge-secondary">
                      <FaMapMarkerAlt size={12} />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <div className="exp-card-body">
                  <h5 className="responsibilities-title">Key Responsibilities & Achievements:</h5>
                  <ul className="responsibilities-list">
                    {exp.responsibilities.map((resp, respIdx) => (
                      <motion.li
                        key={respIdx}
                        className="resp-item"
                        initial={{ opacity: 0, x: -15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: respIdx * 0.1, duration: 0.5 }}
                      >
                        <span className="resp-icon">
                          <FaCheckCircle />
                        </span>
                        <span className="resp-text">{resp}</span>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
