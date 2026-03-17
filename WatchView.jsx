import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Play } from 'lucide-react';
import { translations } from '../constants';

const WatchView = ({ lang }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const t = translations[lang] || translations.en;
  const [movie, setMovie] = useState(null);
  const [trailer, setTrailer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showPlayer, setShowPlayer] = useState(false);

  useEffect(() => {
    const fetchMovieData = async () => {
      try {
        setLoading(true);
        const movieRes = await fetch(`/api/tmdb/movie/${id}?language=${lang === 'hi' ? 'hi-IN' : 'en-US'}`);
        const movieData = await movieRes.json();
        setMovie(movieData);

        const videoRes = await fetch(`/api/tmdb/movie/${id}/videos?language=en-US`);
        const videoData = await videoRes.json();
        const foundTrailer = videoData.results?.find(v => v.type === 'Trailer' && v.site === 'YouTube') || videoData.results?.[0];
        setTrailer(foundTrailer?.key);
      } catch (err) {
        console.error("Error fetching watch data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieData();
  }, [id, lang]);

  if (loading) return (
    <div className="loading-box">
      <div className="spinner"></div>
      <p>{t.loading}</p>
    </div>
  );

  const backdropUrl = movie?.backdrop_path 
    ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}`
    : '';

  return (
    <div className="watch-page">
      <nav className="nav-bar watch-nav">
        <div className="nav-logo" onClick={() => navigate('/')}>PRIME STREAM</div>
        <div className="nav-right">
          <button onClick={() => navigate(-1)} className="back-btn">
            {t.backToHome}
          </button>
        </div>
      </nav>

      {showPlayer && trailer ? (
        <div className="player-full-screen">
          <button className="close-player" onClick={() => setShowPlayer(false)}>✕</button>
          <div className="video-wrapper">
            <iframe
              src={`https://www.youtube.com/embed/${trailer}?autoplay=1&rel=0`}
              title="Trailer"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      ) : (
        <div className="watch-dashboard" style={{ backgroundImage: `url(${backdropUrl})` }}>
          <div className="dashboard-overlay">
            <motion.div 
              className="dashboard-content"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h1 className="dashboard-title">{movie?.title}</h1>
              <p className="dashboard-overview">{movie?.overview}</p>
              <div className="dashboard-actions">
                <button className="hero-btn play-btn" onClick={() => setShowPlayer(true)}>
                  <Play size={24} fill="currentColor" />
                  <span>{lang === 'hi' ? 'चलाएं' : 'Play'}</span>
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WatchView;
