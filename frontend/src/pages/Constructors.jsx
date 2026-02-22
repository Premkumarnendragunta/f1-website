import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getConstructors } from '../api/api';
import { useTilt } from '../hooks/useAnimations';
import { useWikiImage } from '../hooks/useWikiImage';

function ConstructorCard({ c }) {
    const tiltRef = useTilt();
    const [imgError, setImgError] = useState(false);
    const primary = c.colors?.primary || '#E8002D';
    // Fetch team logo from Wikipedia dynamically
    const logoSrc = useWikiImage(c.wikiTitle || c.fullName || c.name, c.logo || '');

    return (
        <Link to={`/constructors/${c.constructorId}`} style={{ textDecoration: 'none' }}>
            <div ref={tiltRef} className="card" style={{ padding: '28px', position: 'relative', overflow: 'hidden', height: '100%', transition: 'all 0.25s' }}>
                {/* Color stripe */}
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: '4px', background: primary }} />

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
                    {/* Team logo or letter badge */}
                    <div style={{
                        width: 60, height: 60, borderRadius: '10px', overflow: 'hidden',
                        background: `${primary}18`, border: `1px solid ${primary}40`,
                        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                    }}>
                        {logoSrc && !imgError ? (
                            <img src={logoSrc} alt={c.name} onError={() => setImgError(true)}
                                style={{ width: '80%', height: '80%', objectFit: 'contain', filter: 'brightness(1.1)' }} />
                        ) : (
                            <span style={{ fontSize: '24px', fontWeight: 900, color: primary }}>{c.name.charAt(0)}</span>
                        )}
                    </div>

                    <div style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', gap: '6px', justifyContent: 'flex-end', flexWrap: 'wrap' }}>
                            {c.championships > 0 && <span className="badge badge-red" style={{ fontSize: '10px' }}>🏆 {c.championships}× WCC</span>}
                            {c.isActive && <span className="badge badge-green" style={{ fontSize: '10px' }}>Active</span>}
                        </div>
                    </div>
                </div>

                <h3 style={{ fontSize: '22px', fontWeight: 800, marginBottom: '4px' }}>{c.name}</h3>
                <div style={{ color: 'var(--text-secondary)', fontSize: '12px', marginBottom: '20px' }}>
                    {c.nationality} · Est. {c.firstSeason}
                    {c.base && <div style={{ marginTop: '2px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>📍 {c.base}</div>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', paddingTop: '16px', borderTop: `1px solid ${primary}30` }}>
                    {[{ val: c.championships, lbl: 'Titles' }, { val: c.wins, lbl: 'Wins' }, { val: c.poles, lbl: 'Poles' }].map(s => (
                        <div key={s.lbl} style={{ textAlign: 'center' }}>
                            <div style={{ fontWeight: 900, fontSize: '20px', color: c.championships > 0 ? primary : 'white' }}>{s.val}</div>
                            <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '2px' }}>{s.lbl}</div>
                        </div>
                    ))}
                </div>

                {/* Championship years dots */}
                {c.championshipYears?.length > 0 && (
                    <div style={{ marginTop: '14px', paddingTop: '12px', borderTop: '1px solid var(--border)', display: 'flex', gap: '4px', flexWrap: 'wrap' }}>
                        {c.championshipYears.map(y => (
                            <span key={y} style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', background: `${primary}18`, color: primary, border: `1px solid ${primary}40` }}>{y}</span>
                        ))}
                    </div>
                )}
            </div>
        </Link>
    );
}

export default function Constructors() {
    const [constructors, setConstructors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        getConstructors().then(r => setConstructors(r.data)).finally(() => setLoading(false));
    }, []);

    const filtered = constructors.filter(c => {
        const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.nationality?.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'all' || (filter === 'active' && c.isActive) || (filter === 'champions' && c.championships > 0);
        return matchSearch && matchFilter;
    });

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;

    return (
        <div className="page">
            <div className="page-header">
                <div className="container">
                    <div className="hero-tag" style={{ marginBottom: '16px' }}>Constructor History</div>
                    <h1>F1 <span style={{ color: 'var(--f1-red)' }}>Constructors</span></h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>{constructors.length} teams across F1 history</p>
                </div>
            </div>

            <div className="container">
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div className="search-bar" style={{ flex: 1, maxWidth: '320px' }}>
                        <span style={{ fontSize: '16px' }}>🔍</span>
                        <input placeholder="Search team or nationality..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        {[['all', 'All'], ['active', '🟢 Active'], ['champions', '🏆 Champions']].map(([val, lbl]) => (
                            <button key={val} onClick={() => setFilter(val)} className="btn btn-outline" style={{
                                padding: '8px 14px', fontSize: '12px',
                                background: filter === val ? 'rgba(232,0,45,0.1)' : 'transparent',
                                borderColor: filter === val ? 'var(--f1-red)' : 'var(--border)',
                                color: filter === val ? 'white' : 'var(--text-secondary)',
                            }}>{lbl}</button>
                        ))}
                    </div>
                </div>

                <div className="grid-3">
                    {filtered.map(c => <ConstructorCard key={c.constructorId} c={c} />)}
                </div>
            </div>
        </div>
    );
}
