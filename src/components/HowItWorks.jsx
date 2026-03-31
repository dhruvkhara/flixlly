import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import './HowItWorks.css';

const steps = [
  {
    num: '01',
    title: 'Make the Call',
    desc: 'Dial our secure toll-free number anytime, anywhere. No appointments necessary.',
  },
  {
    num: '02',
    title: 'Brief Your Assistant',
    desc: 'Explain your legal predicament to our trained intake specialists.',
  },
  {
    num: '03',
    title: 'Get Expert Guidance',
    desc: 'Receive immediate, actionable legal advice from a qualified professional.',
  },
];

const HowItWorks = () => {
  return (
    <section className="how-section">
      <div className="container how-container">
        
        <motion.div 
          className="how-text-content"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="section-subtitle">The Process</span>
          <h2 className="section-title">Simplified Legal Navigation</h2>
          <p className="section-desc">We've removed the barriers to getting sound legal advice. Our streamlined process ensures you get the answers you need without the traditional law firm hassle and waiting times.</p>
          
          <ul className="benefits-list">
            <li><CheckCircle2 className="check-icon"/> <span>Zero retainer fees required</span></li>
            <li><CheckCircle2 className="check-icon"/> <span>Pay by the minute or flat rate</span></li>
            <li><CheckCircle2 className="check-icon"/> <span>Vetted legal professionals</span></li>
          </ul>
        </motion.div>

        <div className="how-steps">
          {steps.map((step, idx) => (
            <motion.div 
              key={idx} 
              className="step-card"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
            >
              <div className="step-num">{step.num}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-desc">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default HowItWorks;
