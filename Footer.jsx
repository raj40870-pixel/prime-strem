import React from 'react';

const Footer = ({ t, navigate }) => {
  return (
    <footer className="footer-section">
      <h2 className="footer-h2">{t.watchWithUs}</h2>
      <p className="footer-p">{t.footerSub}</p>
      <div className="footer-nav">
        <span className="footer-link" onClick={() => navigate('/')}>{t.home}</span>
        <span className="footer-link" onClick={() => navigate('/explore')}>{t.movies}</span>
        <span className="footer-link" onClick={() => navigate('/explore')}>{t.tvShows}</span>
      </div>
      <p className="footer-copy">{t.rights}</p>
    </footer>
  );
};

export default Footer;
