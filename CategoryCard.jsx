import React from 'react';
import { motion } from 'motion/react';

const CategoryCard = ({ category, lang, onClick }) => {
  const title = category.title[lang] || category.title['en'];
  
  return (
    <motion.div 
      className="movie-card"
      whileHover={{ scale: 1.05 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      onClick={() => onClick(category)}
      style={{ cursor: 'pointer' }}
    >
      <div className="movie-img-box">
        <img 
          src={category.image} 
          alt={title} 
          className="movie-img" 
          referrerPolicy="no-referrer" 
        />
      </div>
      <div className="movie-info-box">
        <h3 className="movie-title">{title}</h3>
      </div>
    </motion.div>
  );
};

export default CategoryCard;
