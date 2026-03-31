import React from 'react';
import { motion } from 'framer-motion';
import { FileText, PhoneCall, Scale, Shield } from 'lucide-react';
import './Services.css';

const servicesData = [
  {
    icon: <PhoneCall size={32} />,
    title: 'Instant Consultations',
    description: 'Connect with legal professionals over the phone within minutes, 24/7.',
  },
  {
    icon: <FileText size={32} />,
    title: 'Document Review',
    description: 'Send us your contracts or legal documents for rapid, thorough analysis.',
  },
  {
    icon: <Scale size={32} />,
    title: 'Legal Strategy',
    description: 'Get actionable advice and step-by-step guidance tailored to your specific situation.',
  },
  {
    icon: <Shield size={32} />,
    title: 'Confidentiality Guaranteed',
    description: 'Your privacy is our utmost priority. All conversations are strictly privileged.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
  },
};

const Services = () => {
  return (
    <section className="services-section">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Our Expertise</span>
          <h2 className="section-title">Comprehensive Legal Support<br/>Just a Call Away</h2>
        </motion.div>

        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          {servicesData.map((service, idx) => (
            <motion.div key={idx} variants={cardVariants} className="service-card glass-panel">
              <div className="service-icon-wrapper">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Services;
