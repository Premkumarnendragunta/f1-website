import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getConstructor } from '../api/api';
import { useCountUp } from '../hooks/useAnimations';
import { useWikiImage } from '../hooks/useWikiImage';

function AnimatedStat({ value, label, color }) {
    const [count, ref] = useCountUp(value);
    return (
        <div ref={ref} className="stat-box" style={{ position: 'relative' }}>
            <div className="stat-value" style={{ fontSize: '32px', color }}>{count}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
}

export default function ConstructorDetail() {
    const { id } = useParams();
    const [constructor, setConstructor] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        getConstructor(id).then(r => setConstructor(r.data)).catch(() => setConstructor(null)).finally(() => setLoading(false));
    }, [id]);

    const logoSrc = useWikiImage(constructor?.wikiTitle || constructor?.fullName || constructor?.name || '', constructor?.logo || '');

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;
    if (!constructor) return (
        <div className="page">
            <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
                <h2>Constructor not found</h2>
                <Link to="/constructors" className="btn btn-primary" style={{ marginTop: '24px' }}>← Back to Constructors</Link>
            </div>
        </div>
    );

    const primary = constructor.colors?.primary || '#E8002D';

    return (
        <div className="page">
            {/* Hero */}
            <div style={{
                background: `linear-gradient(135deg, ${primary}12 0%, transparent 60%), var(--bg-dark)`,
                borderBottom: `1px solid ${primary}30`, padding: '64px 0 48px',
            }}>
                <div className="container">
                    <Link to="/constructors" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '13px', display: 'inline-block', marginBottom: '20px' }}>← Constructors</Link>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '40px', flexWrap: 'wrap' }}>
                        {/* Team logo */}
                        <div style={{
                            width: 100, height: 100, borderRadius: '16px', overflow: 'hidden', flexShrink: 0,
                            background: `${primary}15`, border: `2px solid ${primary}50`,
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            boxShadow: `0 0 30px ${primary}25`,
                        }}>
                            {logoSrc && !imgError ? (
                                <img src={logoSrc} alt={constructor.name} onError={() => setImgError(true)}
                                    style={{ width: '85%', height: '85%', objectFit: 'contain' }} />
                            ) : (
                                <span style={{ fontSize: '40px', fontWeight: 900, color: primary }}>{constructor.name.charAt(0)}</span>
                            )}
                        </div>

                        <div style={{ flex: 1 }}>
                            <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                                {constructor.championships > 0 && <span className="badge badge-red">🏆 {constructor.championships}× WCC</span>}
                                {constructor.isActive && <span className="badge badge-green">Active 2026</span>}
                            </div>
                            <h1 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 900, marginBottom: '8px' }}>
                                {constructor.fullName || constructor.name}
                            </h1>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7' }}>
                                <span>{constructor.nationality}</span>
                                {constructor.base && <span> · 📍 {constructor.base}</span>}
                                {constructor.firstSeason && <span> · Est. {constructor.firstSeason}</span>}
                                {constructor.teamPrincipal && <span> · TP: {constructor.teamPrincipal}</span>}
                            </div>
                        </div>

                        {constructor.championships > 0 && (
                            <div style={{ textAlign: 'center', flexShrink: 0 }}>
                                <div style={{ fontSize: '72px', fontWeight: 900, color: primary, lineHeight: 1, textShadow: `0 0 40px ${primary}50` }}>
                                    {constructor.championships}
                                </div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>WCC Titles</div>
                                <div style={{ marginTop: '8px', display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'center' }}>
                                    {constructor.championshipYears?.map(y => (
                                        <Link key={y} to={`/seasons/${y}`} style={{ fontSize: '10px', fontWeight: 700, padding: '2px 6px', borderRadius: '4px', background: `${primary}18`, color: primary, border: `1px solid ${primary}40`, textDecoration: 'none' }}>{y}</Link>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            <div className="container" style={{ paddingTop: '40px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '12px', marginBottom: '40px' }}>
                    <AnimatedStat value={constructor.wins} label="Race Wins" color={primary} />
                    <AnimatedStat value={constructor.poles} label="Pole Positions" color={primary} />
                    <AnimatedStat value={constructor.podiums} label="Podiums" color={primary} />
                    <AnimatedStat value={constructor.fastestLaps} label="Fastest Laps" color={primary} />
                </div>

                {constructor.bio && (
                    <div className="card" style={{ padding: '28px', borderTop: `3px solid ${primary}` }}>
                        <h3 style={{ marginBottom: '16px', color: primary }}>History</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.85', fontSize: '15px' }}>{constructor.bio}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
