import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_LINKS = [
    { path: '/', label: 'Home' },
    { path: '/seasons', label: 'Seasons' },
    { path: '/drivers', label: 'Drivers' },
    { path: '/constructors', label: 'Constructors' },
    { path: '/circuits', label: 'Circuits' },
    { path: '/records', label: 'Records' },
    { path: '/about', label: 'About' },
];

// Official F1 style SVG wordmark logo
function F1Logo() {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 40" width="100" height="34">
            {/* F letter */}
            <rect x="2" y="4" width="5" height="32" fill="#E8002D" rx="1" />
            <rect x="2" y="4" width="20" height="6" fill="#E8002D" rx="1" />
            <rect x="2" y="18" width="16" height="5" fill="#E8002D" rx="1" />
            {/* 1 letter */}
            <rect x="28" y="4" width="5" height="32" fill="white" rx="1" />
            <polygon points="28,4 24,10 28,10" fill="white" />
            {/* Speed chevron */}
            <polygon points="38,4 36,20 38,20 40,36 60,36 58,20 62,20 64,4" fill="#E8002D" opacity="0.7" />
            <polygon points="44,4 42,20 44,20 46,36 56,36 54,20 58,20 60,4" fill="#E8002D" />
        </svg>
    );
}

export default function Navbar() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState(() => localStorage.getItem('f1-theme') || 'dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem('f1-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(t => t === 'dark' ? 'light' : 'dark');
    };

    return (
        <nav className="navbar">
            <div className="navbar-inner container">
                <Link to="/" className="navbar-logo">
                    <F1Logo />
                    <span className="navbar-brand">Formula 1</span>
                </Link>

                <ul className={`navbar-links ${menuOpen ? 'open' : ''}`}>
                    {NAV_LINKS.map(({ path, label }) => (
                        <li key={path}>
                            <Link
                                to={path}
                                className={`navbar-link ${location.pathname === path || (path !== '/' && location.pathname.startsWith(path)) ? 'active' : ''}`}
                                onClick={() => setMenuOpen(false)}
                            >
                                {label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="navbar-right">
                    <button
                        className="theme-toggle"
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                        style={{
                            background: 'none', border: 'none', cursor: 'pointer',
                            color: 'var(--text-secondary)', padding: '8px',
                            display: 'flex', alignItems: 'center', transition: 'color 0.2s'
                        }}
                        onMouseEnter={(e) => e.target.style.color = 'var(--f1-red)'}
                        onMouseLeave={(e) => e.target.style.color = 'var(--text-secondary)'}
                    >
                        {theme === 'dark' ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5" /><line x1="12" y1="1" x2="12" y2="3" /><line x1="12" y1="21" x2="12" y2="23" /><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" /><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" /><line x1="1" y1="12" x2="3" y2="12" /><line x1="21" y1="12" x2="23" y2="12" /><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" /><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" /></svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" /></svg>
                        )}
                    </button>
                    <span className="navbar-season">
                        <span className="live-dot" />
                        2026 Season
                    </span>
                    <button className="navbar-burger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
                        <span style={{ transform: menuOpen ? 'rotate(45deg) translate(5px, 5px)' : 'none', transition: '0.2s' }} />
                        <span style={{ opacity: menuOpen ? 0 : 1, transition: '0.2s' }} />
                        <span style={{ transform: menuOpen ? 'rotate(-45deg) translate(5px, -5px)' : 'none', transition: '0.2s' }} />
                    </button>
                </div>
            </div>
        </nav>
    );
}
