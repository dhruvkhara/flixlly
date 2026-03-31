import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacityText = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scaleText = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        duration: 0.8, 
        ease: [0.22, 1, 0.36, 1] 
      } 
    },
  };

  return (
    <section ref={heroRef} className="hero-section">
      {/* Background with Parallax */}
      <motion.div 
        className="hero-bg"
        style={{ y: yBg }}
      >
        <div className="gradient-sphere sphere-1"></div>
        <div className="gradient-sphere sphere-2"></div>
      </motion.div>

      <motion.div 
        className="hero-content"
        style={{ opacity: opacityText, scale: scaleText }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="hero-badge glass-panel">
          <ShieldCheck size={16} className="badge-icon" />
          <span>Confidential Legal Support 24/7</span>
        </motion.div>

        <motion.h1 variants={itemVariants} className="hero-title">
          Navigate the Law with <br />
          <span className="text-gradient">FILXLYY</span>
        </motion.h1>

        <motion.p variants={itemVariants} className="hero-subtitle">
          Your trusted telephone legal assistant. Get instant, reliable, and expert legal guidance without leaving your home.
        </motion.p>

        <motion.div variants={itemVariants} className="hero-cta-group">
          <motion.button 
            whileHover={{ scale: 1.05, boxShadow: '0 0 25px rgba(230, 190, 138, 0.4)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-primary hero-btn"
          >
            Start Your Consultation
            <ArrowRight size={18} />
          </motion.button>

          <motion.button 
            whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
            whileTap={{ scale: 0.95 }}
            className="btn-outline hero-btn"
          >
            Explore Services
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Decorative Bottom Line */}
      <div className="hero-bottom-fade"></div>
    </section>
  );
};

export default Hero;
