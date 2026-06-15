import React from 'react';
import { motion } from 'framer-motion';
import { FaCertificate, FaExternalLinkAlt, FaAward } from 'react-icons/fa';
import { SiWipro } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import wiproCert from '../../assets/wipro-java-certificate.pdf';
import fullstackCert from '../../assets/fullstack-java-certificate.pdf';
import './Certifications.css';

const Certifications = () => {
  const certificationsData = [
    {
      title: 'Microsoft Azure Fundamentals (AZ-900)',
      issuer: 'Microsoft',
      badge: 'Microsoft Certified',
      icon: <VscAzure color="#0078D4" />,
      credentialUrl: 'https://learn.microsoft.com/api/credentials/share/en-us/JEGAJITHS-3671/56851B6A3D340801?sharingId=D094CBA83A5A241A', // Azure URL
      details: 'Validated foundational cloud knowledge, including cloud concepts, Azure architecture and services, and Azure management and governance.'
    },
    {
      title: 'Wipro TalentNext Java Full Stack Certification',
      issuer: 'Wipro',
      badge: 'TalentNext Certified',
      icon: <SiWipro color="#000000" style={{ background: '#FFF', borderRadius: '50%', padding: '2px' }} />,
      credentialUrl: wiproCert,
      details: 'Intensive certification program validating advanced Java development skills, JEE paradigms, Hibernate, Spring, and database layers.'
    },
    {
      title: 'Full Stack Java Development Program',
      issuer: 'Professional Training Program',
      badge: 'Professional Training',
      icon: <FaAward color="#F89820" />,
      credentialUrl: fullstackCert,
      details: 'Comprehensive software training program focused on core Java programming, Object-Oriented patterns, and full-stack web architectures.'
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

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' }
    }
  };

  return (
    <section id="certifications" className="certs-section section-padding">
      <div className="glow-orb glow-orb-primary" style={{ top: '20%', left: '5%' }}></div>
      
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Credentials</span>
          <h2 className="section-title">Certifications</h2>
        </div>

        {/* Certifications Grid */}
        <motion.div 
          className="certs-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {certificationsData.map((cert, idx) => (
            <motion.div 
              key={idx}
              className="cert-card glass-card"
              variants={cardVariants}
            >
              <div className="cert-header">
                <div className="cert-logo-box">
                  {cert.icon}
                </div>
                {cert.badge && (
                  <span className="badge badge-secondary cert-badge-text">
                    {cert.badge}
                  </span>
                )}
              </div>

              <div className="cert-info">
                <h3 className="cert-title">{cert.title}</h3>
                <span className="cert-issuer">Issued by: <strong>{cert.issuer}</strong></span>
                <p className="cert-details">{cert.details}</p>
              </div>

              <div className="cert-action">
                <a 
                  href={cert.credentialUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="btn btn-secondary cert-btn"
                >
                  <FaCertificate />
                  {cert.issuer === 'Microsoft' ? 'View Credential' : 'View Certificate'}
                  <FaExternalLinkAlt size={10} className="external-icon" />
                </a>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Certifications;
