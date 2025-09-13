import React from 'react';

const Header = ({ t, onLogout, onShowSection, language, onLanguageChange, currentUser }) => {
  return (
    <header>
      <nav>
        <div className="logo">{t.title}</div>
        {currentUser && (
          <ul className="nav-links">
            <li><a onClick={() => onShowSection('data-collection')}>{t.reportData}</a></li>
            <li><a onClick={() => onShowSection('dashboard')}>{t.dashboard}</a></li>
            <li><a onClick={() => onShowSection('alerts')}>{t.alerts}</a></li>
            <li><a onClick={() => onShowSection('education')}>{t.education}</a></li>
            <li><button onClick={onLogout}>{t.logout}</button></li>
          </ul>
        )}
        <div className="lang-switcher">
          <select value={language} onChange={onLanguageChange}>
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="as">অসমীয়া</option>
          </select>
        </div>
      </nav>
    </header>
  );
};

export default Header;