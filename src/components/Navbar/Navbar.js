import React, { useState, useEffect } from 'react';
import './Navbar.css';
import logo from '../../assets/images/Group 3.png';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'HOME', href: '#home' },
    { label: 'ABOUT', href: '#team' },
    { label: 'FEATURES', href: '#features' },
    { label: 'ROADMAP', href: '#roadmap' },
    { label: 'FAQ', href: '#faq' },
    { label: 'INSIGHTS', href: '#insights' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
      <div className="container">
        <a href="#home" className="navbar__logo">
          <img src={logo} alt="Fironic" className="navbar__logo-img" />
        </a>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {navLinks.map((link, index) => (
            <li key={index}>
              <a
                href={link.href}
                className={`navbar__link ${index === 0 ? 'navbar__link--active' : ''}`}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="navbar__actions">
         <button className="navbar__cta">
  <span className="navbar__cta-icon">
    <span className="play-arrow">▶</span>
    <span className="sparkle s1">✦</span>
    <span className="sparkle s2">✦</span>
  </span>
  TRY IT NOW
</button>
          <button
            className="navbar__menu-toggle"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
