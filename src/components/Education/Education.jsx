import React from 'react';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaCalendarAlt, FaMapMarkerAlt, FaBook } from 'react-icons/fa';
import './Education.css';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Engineering',
      major: 'Computer Science and Engineering',
      institution: 'Sri Krishna College of Engineering and Technology (SKCET)',
      location: 'Coimbatore, India',
      duration: '2021 – 2025',
      gpa: '7.5 / 10',
      highlights: [
        'Specialization in Web Technologies and Enterprise Software architectures.',
        'Core coursework: Data Structures & Algorithms, Web Technology, Database Management Systems, Software Engineering.',
        'Actively participated in technical clubs, hackathons, and collaborative software projects.'
      ]
    }
  ];

  return (
    <section id="education" className="edu-section section-padding">
      <div className="glow-orb glow-orb-secondary" style={{ bottom: '15%', right: '10%' }}></div>

      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <span className="section-subtitle">Academic Background</span>
          <h2 className="section-title">Education</h2>
        </div>

        {/* Education Display Container */}
        <div className="edu-container">
          {educationData.map((edu, idx) => (
            <motion.div
              key={idx}
              className="edu-card glass-card"
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              {/* Left Column: Degree & Branding */}
              <div className="edu-card-left">
                <div className="edu-icon-circle">
                  <FaGraduationCap />
                </div>
                <div className="edu-major-info">
                  <span className="badge badge-secondary edu-duration">
                    <FaCalendarAlt size={12} />
                    {edu.duration}
                  </span>
                  <h3 className="edu-degree">{edu.degree}</h3>
                  <h4 className="edu-major text-gradient">{edu.major}</h4>
                </div>
              </div>

              {/* Right Column: Details & GPA */}
              <div className="edu-card-right">
                <div className="edu-institute-info">
                  <h4 className="edu-institution">{edu.institution}</h4>
                  <span className="edu-location">
                    <FaMapMarkerAlt size={12} />
                    {edu.location}
                  </span>
                </div>

                <div className="edu-gpa-badge">
                  <span className="gpa-label">CGPA / GPA</span>
                  <span className="gpa-value">{edu.gpa}</span>
                </div>

                <div className="edu-highlights-list">
                  <h5 className="highlights-title">
                    <FaBook className="book-icon" />
                    Key Focus Areas & Academic Achievements:
                  </h5>
                  <ul>
                    {edu.highlights.map((highlight, hIdx) => (
                      <li key={hIdx}>{highlight}</li>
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

export default Education;
