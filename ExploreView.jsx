import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MovieRow from '../components/MovieRow';
import { translations } from '../constants';

const ExploreView = ({ lang }) => {
  const t = translations[lang] || translations.en;
  const navigate = useNavigate();
  const [sections, setSections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAllData = async () => {
    const endpoints = [
      { id: 1, title: { en: 'Now Playing', hi: 'अभी चल रही है' }, path: 'movie/now_playing' },
      { id: 2, title: { en: 'Popular', hi: 'लोकप्रिय' }, path: 'movie/popular' },
      { id: 3, title: { en: 'Top Rated', hi: 'टॉप रेटेड' }, path: 'movie/top_rated' },
      { id: 4, title: { en: 'Upcoming', hi: 'आने वाली' }, path: 'movie/upcoming' }
    ];

    try {
      setLoading(true);
      setError(null);
      const results = await Promise.all(endpoints.map(async (ep) => {
        try {
          const url = `/api/tmdb/${ep.path}?language=${lang === 'hi' ? 'hi-IN' : 'en-US'}`;
          const res = await fetch(url);
          if (!res.ok) throw new Error(`Status: ${res.status}`);
          let data = await res.json();
          if (lang === 'hi' && (!data.results || data.results.length === 0)) {
            const fallbackRes = await fetch(`/api/tmdb/${ep.path}?language=en-US`);
            data = await fallbackRes.json();
          }
          return { title: ep.title[lang] || ep.title['en'], movies: data.results || [] };
        } catch (innerErr) {
          return { title: ep.title[lang], movies: [], error: true };
        }
      }));
      setSections(results);
    } catch (err) {
      console.error("Error fetching explore data:", err);
      setError(lang === 'hi' ? 'डेटा लोड करने में विफल।' : 'Failed to load data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, [lang]);

  return (
    <div className="explore-page">
      <nav className="nav-bar explore-nav">
        <div className="nav-logo" style={{ color: '#e50914' }} onClick={() => navigate('/')}>PRIME STREAM</div>
        <div className="nav-right">
          <button onClick={() => navigate('/')} className="back-btn">
            {t.backToHome}
          </button>
        </div>
      </nav>

      <div className="explore-content">
        {error && <div className="error-message-box">{error}</div>}
        {loading ? (
          <div className="loading-box">
            <div className="spinner"></div>
            <p>{t.loading}</p>
          </div>
        ) : (
          sections.map((section, idx) => (
            <MovieRow 
              key={idx} 
              title={section.title} 
              movies={section.movies} 
              onMovieClick={(movie) => navigate(`/watch/${movie.id}`)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default ExploreView;
