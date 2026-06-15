import React from 'react';
import { motion } from 'framer-motion';
import {
  FaHtml5, FaCss3Alt, FaJs, FaReact, FaJava, FaGitAlt, FaGithub, FaTerminal, FaCode, FaShieldAlt
} from 'react-icons/fa';
import {
  SiSpringboot, SiMysql, SiLangchain, SiPostman
} from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import { TbBrain, TbHierarchy3, TbNetwork, TbDatabase, TbAdjustmentsHorizontal, TbRobot } from 'react-icons/tb';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      icon: <FaReact />,
      skills: [
        { name: 'HTML', level: 95, icon: <FaHtml5 color="#E34F26" /> },
        { name: 'CSS', level: 90, icon: <FaCss3Alt color="#1572B6" /> },
        { name: 'JavaScript', level: 85, icon: <FaJs color="#F7DF1E" /> },
        { name: 'ReactJS', level: 85, icon: <FaReact color="#61DAFB" /> },
        { name: 'Thymeleaf', level: 80, icon: <FaCode color="#005F0F" /> }
      ]
    },
    {
      title: 'Backend Development',
      icon: <FaTerminal />,
      skills: [
        { name: 'Java', level: 90, icon: <FaJava color="#F89820" /> },
        { name: 'Spring Boot', level: 85, icon: <SiSpringboot color="#6DB33F" /> },
        { name: 'Spring Security', level: 80, icon: <FaShieldAlt color="#FFC000" /> },
        { name: 'Hibernate', level: 85, icon: <TbHierarchy3 color="#59666C" /> },
        { name: 'JPA', level: 85, icon: <TbDatabase color="#38BDF8" /> },
        { name: 'REST APIs', level: 90, icon: <FaTerminal color="#A78BFA" /> }
      ]
    },
    {
      title: 'AI Engineering',
      icon: <TbRobot />,
      skills: [
        { name: 'LangChain', level: 90, icon: <SiLangchain color="#13B6B5" /> },
        { name: 'LangGraph', level: 85, icon: <TbHierarchy3 color="#8B5CF6" /> },
        { name: 'LLMs', level: 90, icon: <TbBrain color="#38BDF8" /> },
        { name: 'RAG', level: 85, icon: <TbNetwork color="#A78BFA" /> },
        { name: 'Prompt Engineering', level: 90, icon: <TbAdjustmentsHorizontal color="#F472B6" /> },
        { name: 'AI Agents', level: 80, icon: <TbRobot color="#34D399" /> },
        { name: 'Vector Databases', level: 85, icon: <TbDatabase color="#F59E0B" /> }
      ]
    },
    {
      title: 'Cloud & DB',
      icon: <VscAzure />,
      skills: [
        { name: 'Microsoft Azure', level: 80, icon: <VscAzure color="#0078D4" /> },
        { name: 'MySQL', level: 85, icon: <SiMysql color="#4479A1" /> }
      ]
    },
    {
      title: 'Tools',
      icon: <FaGitAlt />,
      skills: [
        { name: 'Git', level: 85, icon: <FaGitAlt color="#F05032" /> },
        { name: 'GitHub', level: 90, icon: <FaGithub color="#FFFFFF" /> },
        { name: 'VS Code', level: 95, icon: <FaTerminal color="#007ACC" /> },
        { name: 'Postman', level: 85, icon: <SiPostman color="#FF6C37" /> }
      ]
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="skills-section section-padding">
      <div className="glow-orb glow-orb-secondary" style={{ bottom: '10%', left: '5%' }}></div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Proficiency</span>
          <h2 className="section-title">Technical Skills</h2>
        </div>

        {/* Skills Grid */}
        <motion.div
          className="skills-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={catIdx}
              className="skills-category-card glass-card"
              variants={cardVariants}
            >
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-title">{category.title}</h3>
              </div>

              <div className="skills-list">
                {category.skills.map((skill, skillIdx) => (
                  <div key={skillIdx} className="skill-item">
                    <div className="skill-info">
                      <div className="skill-name-icon">
                        <span className="skill-icon">{skill.icon}</span>
                        <span className="skill-name">{skill.name}</span>
                      </div>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    {/* Progress Bar Container */}
                    <div className="progress-bar-container">
                      <motion.div
                        className="progress-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, ease: 'easeOut', delay: 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
