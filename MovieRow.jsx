import React, { useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

const MovieRow = ({ title, movies, onMovieClick }) => {
  const rowRef = useRef(null);

  const scroll = (direction) => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth * 0.8 
        : scrollLeft + clientWidth * 0.8;
      
      rowRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const handleWheel = (e) => {
    if (rowRef.current) {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        rowRef.current.scrollLeft += e.deltaY;
        if (
          (e.deltaY > 0 && rowRef.current.scrollLeft < rowRef.current.scrollWidth - rowRef.current.clientWidth) ||
          (e.deltaY < 0 && rowRef.current.scrollLeft > 0)
        ) {
          e.preventDefault();
        }
      }
    }
  };

  return (
    <div className="movie-row-container">
      <h2 className="row-title">{title}</h2>
      <div className="row-wrapper">
        <button className="row-arrow left" onClick={() => scroll('left')} aria-label="Scroll Left">
          <ChevronLeft size={30} />
        </button>
        
        <div 
          className="row-posters" 
          ref={rowRef}
          onWheel={handleWheel}
        >
          {movies.map((movie) => (
            <motion.div 
              key={movie.id} 
              className="row-poster-card"
              whileHover={{ scale: 1.1 }}
              onClick={() => onMovieClick(movie)}
            >
              <img 
                src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750'} 
                alt={movie.title} 
                className="row-poster-img"
                referrerPolicy="no-referrer"
              />
              <div className="row-poster-info">
                <p className="row-poster-title">{movie.title}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <button className="row-arrow right" onClick={() => scroll('right')} aria-label="Scroll Right">
          <ChevronRight size={30} />
        </button>
      </div>
    </div>
  );
};

export default MovieRow;
