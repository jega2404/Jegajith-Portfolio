import React from 'react';
import { 
  FaJava, FaReact, FaDatabase, FaGithub, FaGitAlt 
} from 'react-icons/fa';
import { 
  SiSpringboot, SiMysql, SiLangchain 
} from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import { TbBrain, TbHierarchy3, TbNetwork } from 'react-icons/tb';
import './TechStackMarquee.css';

const TechStackMarquee = () => {
  const techItems = [
    { name: 'Java', icon: <FaJava color="#F89820" /> },
    { name: 'Spring Boot', icon: <SiSpringboot color="#6DB33F" /> },
    { name: 'ReactJS', icon: <FaReact color="#61DAFB" /> },
    { name: 'MySQL', icon: <SiMysql color="#4479A1" /> },
    { name: 'LangChain', icon: <SiLangchain color="#13B6B5" /> },
    { name: 'LangGraph', icon: <TbHierarchy3 color="#8B5CF6" /> },
    { name: 'LLMs', icon: <TbBrain color="#38BDF8" /> },
    { name: 'RAG', icon: <TbNetwork color="#A78BFA" /> },
    { name: 'Azure', icon: <VscAzure color="#0078D4" /> },
    { name: 'Git', icon: <FaGitAlt color="#F05032" /> },
    { name: 'GitHub', icon: <FaGithub color="#FFFFFF" /> }
  ];

  // Double the list to support seamless infinite scroll
  const doubleTechItems = [...techItems, ...techItems, ...techItems];

  return (
    <div className="tech-marquee-wrapper">
      <div className="marquee-fade-left"></div>
      <div className="marquee-container">
        <div className="marquee-content">
          {doubleTechItems.map((item, idx) => (
            <div className="marquee-item" key={idx}>
              <span className="marquee-icon">{item.icon}</span>
              <span className="marquee-name">{item.name}</span>
              <span className="marquee-dot">•</span>
            </div>
          ))}
        </div>
      </div>
      <div className="marquee-fade-right"></div>
    </div>
  );
};

export default TechStackMarquee;
