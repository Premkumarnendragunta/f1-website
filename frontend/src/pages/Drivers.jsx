import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getDrivers } from '../api/api';
import { useTilt } from '../hooks/useAnimations';
import { useWikiImage } from '../hooks/useWikiImage';

const NATIONALITY_FLAG = {
    'Argentine': '🇦🇷', 'Italian': '🇮🇹', 'British': '🇬🇧', 'American': '🇺🇸',
    'Brazilian': '🇧🇷', 'Austrian': '🇦🇹', 'German': '🇩🇪', 'Finnish': '🇫🇮',
    'French': '🇫🇷', 'Australian': '🇦🇺', 'Dutch': '🇳🇱', 'Canadian': '🇨🇦',
    'Spanish': '🇪🇸', 'New Zealander': '🇳🇿', 'South African': '🇿🇦',
    'Mexican': '🇲🇽', 'Monégasque': '🇲🇨', 'Thai': '🇹🇭',
};

function DriverCard({ driver }) {
    const flag = NATIONALITY_FLAG[driver.nationality] || '🏁';
    const tiltRef = useTilt();
    const [imgError, setImgError] = useState(false);
    const hue = driver.name.charCodeAt(0) * 37 % 360;
    // Fetch real Wikipedia portrait dynamically — always correct, no filename guessing
    const imgSrc = useWikiImage(driver.wikiTitle || driver.name, driver.image || '');

    return (
        <Link to={`/drivers/${driver.driverId}`} style={{ textDecoration: 'none' }}>
            <div ref={tiltRef} className="card driver-card" style={{ position: 'relative', overflow: 'hidden', height: '100%' }}>
                {/* Team color accent top bar */}
                {driver.championships > 0 && (
                    <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: 'var(--f1-red)', zIndex: 1 }} />
                )}

                {/* Portrait image area */}
                <div style={{
                    height: '180px', overflow: 'hidden', position: 'relative',
                    background: `linear-gradient(135deg, hsl(${hue},40%,12%), hsl(${hue},30%,8%))`,
                }}>
                    {imgSrc && !imgError ? (
                        <>
                            <img
                                src={imgSrc}
                                alt={driver.name}
                                onError={() => setImgError(true)}
                                style={{
                                    width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center',
                                    filter: 'brightness(0.85) contrast(1.1)',
                                    transition: 'transform 0.4s ease',
                                }}
                                className="driver-portrait"
                            />
                            <div style={{
                                position: 'absolute', inset: 0,
                                background: 'linear-gradient(to bottom, transparent 50%, rgba(0,0,0,0.85) 100%)',
                            }} />
                        </>
                    ) : (
                        <div style={{
                            width: '100%', height: '100%',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            fontSize: '64px', fontWeight: 900, color: `hsl(${hue},60%,60%)`,
                            opacity: 0.6,
                        }}>{driver.name.charAt(0)}</div>
                    )}

                    {/* Number badge */}
                    {driver.number && (
                        <div style={{
                            position: 'absolute', top: '10px', right: '10px',
                            fontSize: '28px', fontWeight: 900, color: 'white',
                            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                            fontStyle: 'italic',
                        }}>{driver.number}</div>
                    )}

                    {/* Active badge */}
                    {driver.isActive && (
                        <div style={{ position: 'absolute', top: '10px', left: '10px' }}>
                            <span className="badge badge-green">2026</span>
                        </div>
                    )}

                    {/* Name overlay at bottom of image */}
                    <div style={{ position: 'absolute', bottom: '10px', left: '14px', right: '14px' }}>
                        <div style={{ fontSize: '16px', fontWeight: 800, color: 'white', textShadow: '0 1px 4px rgba(0,0,0,0.8)' }}>
                            {driver.name}
                        </div>
                        <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.7)', marginTop: '2px' }}>
                            {flag} {driver.nationality}
                        </div>
                    </div>
                </div>

                {/* Stats row */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', borderTop: '1px solid var(--border)' }}>
                    {[
                        { val: driver.championships, lbl: 'Titles' },
                        { val: driver.wins, lbl: 'Wins' },
                        { val: driver.poles, lbl: 'Poles' },
                    ].map(s => (
                        <div key={s.lbl} style={{ textAlign: 'center', padding: '12px 8px' }}>
                            <div style={{
                                fontSize: '20px', fontWeight: 900, lineHeight: 1,
                                color: driver.championships > 0 ? 'var(--f1-red)' : 'white',
                            }}>{s.val}</div>
                            <div style={{ fontSize: '9px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em', marginTop: '3px' }}>{s.lbl}</div>
                        </div>
                    ))}
                </div>

                {/* Championship years */}
                {driver.championshipYears?.length > 0 && (
                    <div style={{ padding: '8px 14px 12px', borderTop: '1px solid var(--border)', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {driver.championshipYears.map(y => (
                            <span key={y} style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', background: 'rgba(232,0,45,0.12)', color: 'var(--f1-red)', border: '1px solid rgba(232,0,45,0.2)' }}>{y}</span>
                        ))}
                    </div>
                )}
            </div>
        </Link>
    );
}

export default function Drivers() {
    const [drivers, setDrivers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        getDrivers().then(r => setDrivers(r.data)).finally(() => setLoading(false));
    }, []);

    const filtered = drivers.filter(d => {
        const matchSearch = !search || d.name.toLowerCase().includes(search.toLowerCase()) || d.nationality?.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'all' || (filter === 'champions' && d.championships > 0) || (filter === 'active' && d.isActive);
        return matchSearch && matchFilter;
    });

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;

    return (
        <div className="page">
            <div className="page-header">
                <div className="container">
                    <div className="hero-tag" style={{ marginBottom: '16px' }}>Driver Hall of Fame</div>
                    <h1>F1 <span style={{ color: 'var(--f1-red)' }}>Drivers</span></h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>{drivers.length} drivers from 1950 to 2026</p>
                </div>
            </div>

            <div className="container">
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div className="search-bar" style={{ flex: 1, maxWidth: '320px' }}>
                        <span style={{ fontSize: '16px' }}>🔍</span>
                        <input placeholder="Search driver or nationality..." value={search} onChange={e => setSearch(e.target.value)} />
                        {search && (
                            <button onClick={() => setSearch('')} style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '16px', padding: '0' }}>✕</button>
                        )}
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        {[['all', 'All Drivers'], ['champions', '🏆 Champions Only'], ['active', '🟢 Active 2026']].map(([val, lbl]) => (
                            <button key={val} onClick={() => setFilter(val)} className="btn btn-outline" style={{
                                padding: '8px 14px', fontSize: '12px',
                                background: filter === val ? 'rgba(232,0,45,0.1)' : 'transparent',
                                borderColor: filter === val ? 'var(--f1-red)' : 'var(--border)',
                                color: filter === val ? 'white' : 'var(--text-secondary)',
                            }}>{lbl}</button>
                        ))}
                    </div>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '24px' }}>
                    Showing <strong style={{ color: 'white' }}>{filtered.length}</strong> drivers
                </p>

                <div className="grid-3" style={{ '--card-min': '280px' }}>
                    {filtered.map(d => <DriverCard key={d.driverId} driver={d} />)}
                </div>

                {filtered.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: 'var(--text-secondary)' }}>
                        <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏎️</div>
                        <p>No drivers found matching "{search}"</p>
                        <button onClick={() => { setSearch(''); setFilter('all'); }} className="btn btn-outline" style={{ marginTop: '16px' }}>Clear Filters</button>
                    </div>
                )}
            </div>
        </div>
    );
}
