import React from 'react';
import { motion } from 'motion/react';

const Hero = ({ lang, onExplore, translations }) => {
  const t = translations[lang] || translations.en;
  
  return (
    <div className="hero-section">
      <div className="hero-overlay">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content-wrapper"
        >
          <h1 className="hero-h1">
            <div className="hero-title-line">{t.heroTitle1}</div>
            <div className="hero-title-line">{t.heroTitle2}</div>
          </h1>
          <p className="hero-p">{t.heroSub}</p>
          <button className="hero-btn" onClick={onExplore}>
            {t.exploreNow}
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default Hero;
