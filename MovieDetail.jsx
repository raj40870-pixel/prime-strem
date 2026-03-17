import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { translations, IMAGE_BASE_URL } from '../constants';

const MovieDetail = ({ category, lang, onBack }) => {
  const t = translations[lang] || translations.en;
  const navigate = useNavigate();
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [minRating, setMinRating] = useState(0);

  const fetchCategoryMovies = async () => {
    const endpoints = ['trending/movie/week', 'movie/now_playing', 'movie/popular', 'movie/top_rated', 'movie/upcoming'];
    const endpoint = endpoints[category.id] || 'trending/movie/day';

    try {
      setLoading(true);
      setError(null);
      const res = await fetch(`/api/tmdb/${endpoint}?language=${lang === 'hi' ? 'hi-IN' : 'en-US'}`);
      if (!res.ok) throw new Error(`Status: ${res.status}`);
      let data = await res.json();
      if (lang === 'hi' && (!data.results || data.results.length === 0)) {
        const fallback = await fetch(`/api/tmdb/${endpoint}?language=en-US`);
        data = await fallback.json();
      }
      setMovies(data.results || []);
    } catch (err) {
      console.error(err);
      setError(lang === 'hi' ? 'डेटा लोड करने में विफल।' : 'Failed to load data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchCategoryMovies(); }, [category, lang]);

  const filteredMovies = movies.filter(m => {
    const matchesRating = minRating === 0 || Math.floor(m.vote_average) === minRating;
    const matchesSearch = searchQuery.trim() === '' || m.title?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesRating && matchesSearch;
  });

  return (
    <div className="movie-detail-page">
      <nav className="nav-bar detail-nav">
        <div className="nav-top-row">
          <div className="nav-logo" onClick={() => navigate('/')}>PRIME STREAM</div>
          <div className="nav-rating-container">
            <div className="nav-selector-wrapper">
              <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} className="nav-select">
                <option value="0">{t.allRatings}</option>
                {[9,8,7,6,5].filter(num => movies.some(m => Math.floor(m.vote_average) === num)).map(num => (
                  <option key={num} value={num}>{num} {t.stars}</option>
                ))}
              </select>
              <div className="nav-arrow">▼</div>
            </div>
          </div>
          <div className="nav-right">
            <button onClick={onBack} className="back-btn">{t.backToHome}</button>
          </div>
        </div>
        <div className="nav-bottom-row">
          <div className="nav-search-container">
            <input type="text" placeholder={t.searchPlaceholder} className="nav-search-input" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
          </div>
        </div>
      </nav>

      <div className="detail-main-content">
        <h1 className="category-title">{category.title[lang] || category.title['en']}</h1>
        {error && <div className="error-message-box">{error}</div>}
        {loading ? <div className="loading-box"><div className="spinner"></div></div> : (
          <div className="movie-grid">
            {filteredMovies.map((movie) => (
              <motion.div key={movie.id} className="movie-card">
                <div className="movie-img-box">
                  <img src={movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : 'https://via.placeholder.com/500x750'} alt={movie.title} className="movie-img" referrerPolicy="no-referrer" />
                </div>
                <div className="movie-info-box">
                  <h3 className="movie-title">{movie.title}</h3>
                  <p className="movie-rating">★ {movie.vote_average?.toFixed(1)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieDetail;
