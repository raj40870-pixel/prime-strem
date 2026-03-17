import React from 'react';
import { useNavigate } from 'react-router-dom';

const NotFound = () => {
  const navigate = useNavigate();
  return (
    <div className="not-found-container">
      <div className="not-found-content">
        <h1 className="error-code">404</h1>
        <h2 className="error-message">OOPS! Something went wrong</h2>
        <p className="error-sub">The page you are looking for does not exist.</p>
        <button className="go-home-btn" onClick={() => navigate('/')}>
          Go Back Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
