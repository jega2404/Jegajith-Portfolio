import React from 'react';
import { motion } from 'framer-motion';
import { FaLaptopCode, FaBrain, FaCloud } from 'react-icons/fa';
import './WhatIBring.css';

const WhatIBring = () => {
  const cards = [
    {
      title: 'Full Stack Development',
      description: 'Building scalable, secure web applications using ReactJS, Java, Spring Boot microservices, and MySQL databases.',
      icon: <FaLaptopCode />,
      badge: 'Java & Spring Boot',
      color: 'primary'
    },
    {
      title: 'AI Engineering',
      description: 'Developing intelligent chatbots, RAG pipelines, autonomous AI Agents, LangChain workflows, and LLM integrations.',
      icon: <FaBrain />,
      badge: 'LangChain & LangGraph',
      color: 'secondary'
    },
    {
      title: 'Cloud Knowledge',
      description: 'Leveraging cloud-native patterns and hosting applications securely, backed by Microsoft Azure Fundamentals certification.',
      icon: <FaCloud />,
      badge: 'AZ-900 Certified',
      color: 'primary'
    }
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.15,
        duration: 0.6,
        ease: 'easeOut'
      }
    })
  };

  return (
    <section className="bring-section section-padding">
      <div className="glow-orb glow-orb-primary" style={{ top: '20%', left: '5%' }}></div>
      
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Core Value</span>
          <h2 className="section-title">What I Bring</h2>
        </div>

        <div className="bring-grid">
          {cards.map((card, idx) => (
            <motion.div
              key={idx}
              className={`bring-card glass-card border-${card.color}`}
              custom={idx}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-50px' }}
              variants={cardVariants}
            >
              <div className="bring-card-glow"></div>
              <div className="bring-card-header">
                <div className={`bring-icon-box ${card.color}`}>
                  {card.icon}
                </div>
                <span className={`badge ${card.color === 'secondary' ? 'badge-secondary' : ''}`}>
                  {card.badge}
                </span>
              </div>
              <h3 className="bring-card-title">{card.title}</h3>
              <p className="bring-card-desc">{card.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhatIBring;
