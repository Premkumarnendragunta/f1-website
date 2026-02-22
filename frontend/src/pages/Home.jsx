import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSeasons, getDrivers } from '../api/api';

const NATIONALITY_FLAG = {
    'Argentine': '🇦🇷', 'Italian': '🇮🇹', 'British': '🇬🇧', 'American': '🇺🇸',
    'Brazilian': '🇧🇷', 'Austrian': '🇦🇹', 'German': '🇩🇪', 'Finnish': '🇫🇮',
    'French': '🇫🇷', 'Australian': '🇦🇺', 'Dutch': '🇳🇱', 'Canadian': '🇨🇦',
    'Spanish': '🇪🇸', 'New Zealander': '🇳🇿', 'South African': '🇿🇦',
    'Mexican': '🇲🇽', 'Monégasque': '🇲🇨', 'Thai': '🇹🇭',
};

function HeroSection({ totalSeasons, totalDrivers }) {
    const [idx, setIdx] = useState(0);
    const highlights = [
        { label: 'MOST CHAMPIONSHIPS', value: '7', sub: 'Hamilton & Schumacher' },
        { label: 'MOST RACE WINS', value: '105', sub: 'Lewis Hamilton' },
        { label: 'FIRST F1 RACE', value: '1950', sub: 'British Grand Prix' },
        { label: 'MOST DOMINANT SEASON', value: '2023', sub: 'Verstappen — 19 wins' },
    ];
    useEffect(() => {
        const t = setInterval(() => setIdx(i => (i + 1) % highlights.length), 3000);
        return () => clearInterval(t);
    }, []);

    return (
        <section className="hero" style={{ paddingTop: '64px', position: 'relative', overflow: 'hidden', minHeight: '100vh' }}>

            {/* ── Full-screen background video ── */}
            <video
                autoPlay
                muted
                loop
                playsInline
                style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%',
                    objectFit: 'cover',
                    opacity: 0.45,
                    zIndex: 0,
                    pointerEvents: 'none',
                }}
                src="/media/video/f1-hero.mp4"
            />

            {/* Dark + red gradient overlay for readability */}
            <div style={{
                position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
                background: 'linear-gradient(135deg, rgba(5,5,5,0.92) 0%, rgba(8,8,8,0.75) 40%, rgba(80,0,10,0.35) 75%, rgba(5,5,5,0.95) 100%)',
            }} />

            {/* Speed lines on top of video */}
            {[15, 28, 42, 60, 75].map((left, i) => (
                <div key={i} className="speed-line" style={{ left: `${left}%`, animationDelay: `${i * 0.6}s`, animationDuration: `${3 + i * 0.4}s`, zIndex: 2 }} />
            ))}

            <div className="container" style={{ position: 'relative', zIndex: 3 }}>
                <div className="hero-content">
                    <div className="hero-tag">
                        <span className="live-dot" />
                        2026 Season Underway
                    </div>
                    <h1 className="hero-title">
                        THE PINNACLE
                        <span className="red">OF MOTORSPORT</span>
                    </h1>
                    <p className="hero-subtitle">
                        76 seasons. 34 champions. Over 1,000 races. Dive into the complete history of Formula 1 from 1950 to 2026.
                    </p>

                    <div className="hero-stats">
                        <div className="hero-stat">
                            <div className="hero-stat-val">{totalSeasons || 76}</div>
                            <div className="hero-stat-lbl">Seasons</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-val">1,100+</div>
                            <div className="hero-stat-lbl">Grand Prix</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-val">{totalDrivers || '750+'}</div>
                            <div className="hero-stat-lbl">Drivers</div>
                        </div>
                        <div className="hero-stat">
                            <div className="hero-stat-val">34</div>
                            <div className="hero-stat-lbl">Champions</div>
                        </div>
                    </div>

                    <div className="hero-actions">
                        <Link to="/seasons" className="btn btn-primary">Browse Seasons →</Link>
                        <Link to="/drivers" className="btn btn-outline">Driver Hall of Fame</Link>
                    </div>
                </div>

                {/* Floating stat card */}
                <div style={{
                    position: 'absolute', right: '5%', top: '50%', transform: 'translateY(-50%)',
                    background: 'rgba(20,20,20,0.9)', border: '1px solid var(--border-accent)',
                    borderRadius: '16px', padding: '32px', minWidth: '220px',
                    backdropFilter: 'blur(20px)', display: 'none',
                }} className="hero-card">
                    <div style={{ color: 'var(--text-secondary)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '8px' }}>
                        {highlights[idx].label}
                    </div>
                    <div style={{ fontSize: '56px', fontWeight: 900, color: 'var(--f1-red)', lineHeight: 1, marginBottom: '8px' }}>{highlights[idx].value}</div>
                    <div style={{ color: 'white', fontSize: '14px', fontWeight: 600 }}>{highlights[idx].sub}</div>
                </div>
            </div>

            {/* (car animation removed) */}
        </section>
    );
}

function RecentChampions({ seasons }) {
    const recent = [...seasons].sort((a, b) => b.year - a.year).slice(0, 6);
    return (
        <section className="section">
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                        <h2 className="section-title">Recent <span>Champions</span></h2>
                        <p className="section-subtitle">World Drivers' Championship winners</p>
                    </div>
                    <Link to="/seasons" className="btn btn-outline">All Seasons →</Link>
                </div>
                <div className="grid-3">
                    {recent.map(s => (
                        <Link key={s.year} to={`/seasons/${s.year}`} style={{ textDecoration: 'none' }}>
                            <div className="card" style={{ padding: '24px' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                    <span className="badge badge-red">{s.year}</span>
                                    {s.year === 2026 && <span className="badge badge-green">Current</span>}
                                </div>
                                <div style={{ fontSize: '22px', fontWeight: 800, marginBottom: '6px' }}>{s.champion}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>
                                    {s.constructorChampion || 'TBD'} · {s.rounds} Rounds
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

function AllTimeGreats({ drivers }) {
    const legends = drivers.filter(d => d.championships > 0).slice(0, 8);
    return (
        <section className="section" style={{ background: 'linear-gradient(to bottom, transparent, rgba(232,0,45,0.04), transparent)' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '32px', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                        <h2 className="section-title">All-Time <span>Greats</span></h2>
                        <p className="section-subtitle">World Champions throughout history</p>
                    </div>
                    <Link to="/drivers" className="btn btn-outline">All Drivers →</Link>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                    {legends.map((d, i) => (
                        <Link key={d.driverId} to={`/drivers/${d.driverId}`} style={{ textDecoration: 'none' }}>
                            <div className="card" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '16px' }}>
                                <div style={{
                                    width: 48, height: 48, borderRadius: '50%', flexShrink: 0,
                                    background: `hsl(${i * 37 + 10}, 70%, 30%)`,
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    fontSize: '18px', fontWeight: 900, color: 'white',
                                }}>{d.name.charAt(0)}</div>
                                <div style={{ flex: 1, minWidth: 0 }}>
                                    <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{d.name}</div>
                                    <div style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>
                                        {NATIONALITY_FLAG[d.nationality] || '🏁'} {d.nationality}
                                    </div>
                                </div>
                                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                                    <div style={{ color: 'var(--f1-red)', fontWeight: 900, fontSize: '22px', lineHeight: 1 }}>{d.championships}</div>
                                    <div style={{ color: 'var(--text-muted)', fontSize: '10px', textTransform: 'uppercase' }}>Title{d.championships > 1 ? 's' : ''}</div>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

function QuickStats() {
    const stats = [
        { value: '103', label: 'Hamilton Race Wins', sub: 'All-time record' },
        { value: '65', label: 'Senna Pole Positions', sub: 'Pre-2006 record' },
        { value: '16', label: 'Ferrari Titles', sub: "Most constructors' championships" },
        { value: '1950', label: 'First Grand Prix', sub: 'Silverstone, UK' },
    ];
    return (
        <section className="section">
            <div className="container">
                <h2 className="section-title" style={{ marginBottom: '32px' }}>F1 <span>By The Numbers</span></h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
                    {stats.map(s => (
                        <div key={s.value} className="stat-box">
                            <div className="stat-value">{s.value}</div>
                            <div className="stat-label" style={{ marginBottom: '4px' }}>{s.label}</div>
                            <div style={{ color: 'var(--text-muted)', fontSize: '11px' }}>{s.sub}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default function Home() {
    const [seasons, setSeasons] = useState([]);
    const [drivers, setDrivers] = useState([]);

    useEffect(() => {
        getSeasons().then(r => setSeasons(r.data)).catch(() => { });
        getDrivers({ limit: 20 }).then(r => setDrivers(r.data)).catch(() => { });
    }, []);

    return (
        <div>
            <HeroSection totalSeasons={seasons.length} totalDrivers={drivers.length} />
            {seasons.length > 0 && <RecentChampions seasons={seasons} />}
            {drivers.length > 0 && <AllTimeGreats drivers={drivers} />}
            <QuickStats />
        </div>
    );
}
