import React from 'react';

const Navbar = ({ lang, setLang }) => {
  return (
    <nav className="nav-bar">
      <div className="nav-logo">PRIME STREAM</div>

      <div className="nav-right">
        <div className="nav-selector-wrapper">
          <select 
            value={lang}
            onChange={(e) => {
              if (e.target.value) setLang(e.target.value);
            }}
            className="nav-select"
          >
            <option value="en">English</option>
            <option value="hi">Hindi (हिंदी)</option>
          </select>
          <div className="nav-arrow">▼</div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
