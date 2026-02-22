import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getCircuits } from '../api/api';

export default function Circuits() {
    const [circuits, setCircuits] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        getCircuits().then(r => setCircuits(r.data)).finally(() => setLoading(false));
    }, []);

    const filtered = circuits.filter(c => {
        const matchSearch = !search || c.name.toLowerCase().includes(search.toLowerCase()) || c.country?.toLowerCase().includes(search.toLowerCase()) || c.city?.toLowerCase().includes(search.toLowerCase());
        const matchFilter = filter === 'all' || (filter === 'active' && c.isActive) || (filter === 'historic' && !c.isActive);
        return matchSearch && matchFilter;
    });

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;

    return (
        <div className="page">
            <div className="page-header">
                <div className="container">
                    <div className="hero-tag" style={{ marginBottom: '16px' }}>Grand Prix Venues</div>
                    <h1>F1 <span style={{ color: 'var(--f1-red)' }}>Circuits</span></h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>{circuits.length} circuits used in F1 history</p>
                </div>
            </div>

            <div className="container">
                <div style={{ display: 'flex', gap: '12px', marginBottom: '32px', flexWrap: 'wrap', alignItems: 'center' }}>
                    <div className="search-bar" style={{ flex: 1, maxWidth: '320px' }}>
                        <span>🔍</span>
                        <input placeholder="Search circuit, country, city..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div style={{ display: 'flex', gap: '6px' }}>
                        {[['all', 'All'], ['active', '🟢 Active'], ['historic', '📜 Historic']].map(([val, lbl]) => (
                            <button key={val} onClick={() => setFilter(val)} className="btn btn-outline" style={{
                                padding: '8px 14px', fontSize: '12px',
                                background: filter === val ? 'var(--bg-card)' : 'transparent',
                                borderColor: filter === val ? 'var(--f1-red)' : 'var(--border)',
                                color: filter === val ? 'white' : 'var(--text-secondary)',
                            }}>{lbl}</button>
                        ))}
                    </div>
                </div>

                <div className="grid-3">
                    {filtered.map(c => (
                        <Link key={c.circuitId} to={`/circuits/${c.circuitId}`} style={{ textDecoration: 'none' }}>
                            <div className="card" style={{ padding: '24px', height: '100%' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                                    <span style={{ fontSize: '28px' }}>
                                        {({ 'GB': '🇬🇧', 'MC': '🇲🇨', 'BE': '🇧🇪', 'IT': '🇮🇹', 'DE': '🇩🇪', 'US': '🇺🇸', 'FR': '🇫🇷', 'CH': '🇨🇭', 'ES': '🇪🇸', 'NL': '🇳🇱', 'AR': '🇦🇷', 'AU': '🇦🇺', 'HU': '🇭🇺', 'JP': '🇯🇵', 'MX': '🇲🇽', 'CA': '🇨🇦', 'BR': '🇧🇷', 'BH': '🇧🇭', 'CN': '🇨🇳', 'MY': '🇲🇾', 'TR': '🇹🇷', 'SG': '🇸🇬', 'AE': '🇦🇪', 'AZ': '🇦🇿', 'SA': '🇸🇦', 'QA': '🇶🇦', 'AT': '🇦🇹', 'PT': '🇵🇹' })[c.countryCode] || '🏁'}
                                    </span>
                                    <span className={`badge ${c.isActive ? 'badge-green' : 'badge-gray'}`}>{c.isActive ? 'Active' : 'Historic'}</span>
                                </div>
                                <h3 style={{ fontSize: '16px', fontWeight: 800, marginBottom: '4px' }}>{c.shortName || c.name}</h3>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '13px', marginBottom: '16px' }}>
                                    {c.city}, {c.country}
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '14px' }}>{c.length ? `${c.length} km` : '—'}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Length</div>
                                    </div>
                                    <div>
                                        <div style={{ fontWeight: 700, fontSize: '14px' }}>{c.firstGrandPrix}</div>
                                        <div style={{ fontSize: '10px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>First GP</div>
                                    </div>
                                </div>
                                {c.lapRecord && (
                                    <div style={{ marginTop: '12px', padding: '10px', background: 'rgba(232,0,45,0.06)', borderRadius: '6px', border: '1px solid rgba(232,0,45,0.15)' }}>
                                        <div style={{ fontSize: '11px', color: 'var(--text-secondary)', marginBottom: '2px' }}>LAP RECORD</div>
                                        <div style={{ fontWeight: 700, color: 'var(--f1-red)', fontSize: '14px' }}>{c.lapRecord}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>{c.lapRecordDriver}, {c.lapRecordYear}</div>
                                    </div>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
