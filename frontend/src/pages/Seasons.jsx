import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getSeasons } from '../api/api';

const ERA_LABELS = {
    '1950': { label: 'Pre-car Era', color: '#888' },
    '1958': { label: 'Rear-Engine Revolution', color: '#a0522d' },
    '1966': { label: 'Three-Litre Formula', color: '#8b7536' },
    '1977': { label: 'Ground Effect Era', color: '#2e8b57' },
    '1984': { label: 'Turbocharged Era', color: '#4169e1' },
    '1989': { label: 'Normally Aspirated', color: '#9932cc' },
    '1994': { label: 'Post-Senna Era', color: '#dc143c' },
    '2000': { label: 'Schumacher Dominance', color: '#e8002d' },
    '2005': { label: 'Alonso-Raikkonen Era', color: '#ff6600' },
    '2009': { label: 'KERS Era', color: '#00897b' },
    '2014': { label: 'Hybrid Era (V6)', color: '#00d2be' },
    '2021': { label: 'Ground Effect Returns', color: '#0600ef' },
};

function getEra(year) {
    const eras = Object.keys(ERA_LABELS).map(Number).sort((a, b) => b - a);
    const eraYear = eras.find(e => year >= e);
    return ERA_LABELS[eraYear] || { label: 'Formula One', color: '#555' };
}

export default function Seasons() {
    const [seasons, setSeasons] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [view, setView] = useState('grid'); // grid | list

    useEffect(() => {
        getSeasons()
            .then(r => setSeasons(r.data))
            .finally(() => setLoading(false));
    }, []);

    const filtered = seasons.filter(s =>
        s.year.toString().includes(search) ||
        (s.champion && s.champion.toLowerCase().includes(search.toLowerCase())) ||
        (s.constructorChampion && s.constructorChampion.toLowerCase().includes(search.toLowerCase()))
    );

    if (loading) return (
        <div className="page">
            <div className="spinner-wrap"><div className="spinner" /></div>
        </div>
    );

    return (
        <div className="page">
            <div className="page-header">
                <div className="container">
                    <div className="hero-tag" style={{ marginBottom: '16px' }}>World Championship</div>
                    <h1><span style={{ color: 'var(--f1-red)' }}>1950 – 2026</span> Seasons</h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px', fontSize: '16px' }}>
                        All {seasons.length} Formula 1 World Championship seasons
                    </p>
                </div>
            </div>

            <div className="container">
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px', flexWrap: 'wrap' }}>
                    <div className="search-bar" style={{ maxWidth: '320px', flex: 1 }}>
                        <span>🔍</span>
                        <input
                            placeholder="Search by year, driver, team..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '4px' }}>
                        {['grid', 'list'].map(v => (
                            <button key={v} onClick={() => setView(v)} className="btn btn-outline" style={{
                                padding: '8px 16px', fontSize: '12px',
                                background: view === v ? 'var(--bg-card)' : 'transparent',
                                borderColor: view === v ? 'var(--f1-red)' : 'var(--border)',
                                color: view === v ? 'white' : 'var(--text-secondary)',
                            }}>{v.charAt(0).toUpperCase() + v.slice(1)}</button>
                        ))}
                    </div>
                </div>

                {view === 'grid' ? (
                    <div className="grid-3">
                        {filtered.map(s => {
                            const era = getEra(s.year);
                            return (
                                <Link key={s.year} to={`/seasons/${s.year}`} style={{ textDecoration: 'none' }}>
                                    <div className="card" style={{ padding: '24px', position: 'relative', overflow: 'hidden' }}>
                                        <div style={{
                                            position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                                            background: era.color,
                                        }} />
                                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
                                            <div style={{ fontSize: '36px', fontWeight: 900, color: s.year === 2026 ? 'var(--f1-red)' : 'white', lineHeight: 1 }}>
                                                {s.year}
                                            </div>
                                            <span className="badge badge-gray" style={{ fontSize: '10px', borderColor: era.color + '50', color: era.color }}>
                                                {era.label}
                                            </span>
                                        </div>
                                        <div style={{ fontWeight: 700, fontSize: '18px', marginBottom: '6px' }}>
                                            {s.champion === 'TBD' ? <span style={{ color: 'var(--text-muted)' }}>Champion TBD</span> : s.champion}
                                        </div>
                                        <div style={{ color: 'var(--text-secondary)', fontSize: '12px', display: 'flex', justifyContent: 'space-between' }}>
                                            <span>🏗️ {s.constructorChampion || 'TBD'}</span>
                                            <span>{s.rounds} rounds</span>
                                        </div>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                ) : (
                    <div className="card" style={{ overflow: 'auto' }}>
                        <table className="f1-table">
                            <thead>
                                <tr>
                                    <th>Year</th>
                                    <th>Drivers' Champion</th>
                                    <th>Constructors' Champion</th>
                                    <th>Rounds</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.map(s => (
                                    <tr key={s.year}>
                                        <td><strong style={{ color: 'var(--f1-red)' }}>{s.year}</strong></td>
                                        <td>{s.champion}</td>
                                        <td>{s.constructorChampion || '—'}</td>
                                        <td>{s.rounds}</td>
                                        <td><Link to={`/seasons/${s.year}`} className="btn btn-outline" style={{ padding: '4px 12px', fontSize: '12px' }}>View →</Link></td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
}
