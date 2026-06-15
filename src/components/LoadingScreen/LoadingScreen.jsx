import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import './LoadingScreen.css';

const LoadingScreen = ({ onComplete }) => {
  const [percent, setPercent] = useState(0);
  const [statusText, setStatusText] = useState('Initializing core system...');

  const statusMessages = [
    'Initializing portfolio core...',
    'Loading Java frameworks & Spring Boot...',
    'Connecting MySQL database...',
    'Configuring LangChain & LangGraph agents...',
    'Embedding medical vector records...',
    'Securing Microsoft Azure workspace...',
    'Welcome to Jegajith S Portfolio!'
  ];

  useEffect(() => {
    // Increment loading percentage
    const interval = setInterval(() => {
      setPercent((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500); // Wait 500ms before calling complete
          return 100;
        }
        
        // Update status text based on percentage
        const messageIndex = Math.min(
          Math.floor((prev / 100) * statusMessages.length),
          statusMessages.length - 1
        );
        setStatusText(statusMessages[messageIndex]);

        const increment = Math.floor(Math.random() * 8) + 4;
        return Math.min(prev + increment, 100);
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      className="loader-overlay"
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <div className="loader-container">
        {/* Glowing Logo */}
        <motion.div 
          className="loader-logo"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: [0.8, 1.1, 1], opacity: 1 }}
          transition={{ duration: 0.8, repeat: Infinity, repeatType: 'reverse' }}
        >
          JS
        </motion.div>

        {/* Loading Bar Track */}
        <div className="loader-track">
          <div className="loader-bar" style={{ width: `${percent}%` }}></div>
        </div>

        {/* Stats Row */}
        <div className="loader-meta">
          <span className="loader-text">{statusText}</span>
          <span className="loader-percent">{percent}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
