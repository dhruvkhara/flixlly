import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import './CTA.css';

const CTA = () => {
  return (
    <section className="cta-section">
      <div className="container">
        <motion.div 
          className="cta-card"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8 }}
        >
          <div className="cta-content">
            <motion.h2 
              className="cta-title"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              Ready to Navigate Your Legal Challenges?
            </motion.h2>
            <motion.p 
              className="cta-desc"
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Join thousands who have trusted FILXLYY for fast, reliable, and confidential legal assistance over the phone.
            </motion.p>
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              <button className="btn-primary cta-btn">
                Call Now for Consultation
                <ArrowRight size={18} />
              </button>
            </motion.div>
          </div>
        </motion.div>
      </div>
      
      {/* Simple Footer directly inside CTA section to save time */}
      <footer className="footer text-center">
        <div className="container">
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} FILXLYY. All rights reserved. This service provides telephone legal assistance and attorney referral, not direct legal representation.
          </p>
        </div>
      </footer>
    </section>
  );
};

export default CTA;
