import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getDriver } from '../api/api';
import { useCountUp } from '../hooks/useAnimations';
import { useWikiImage } from '../hooks/useWikiImage';

const NATIONALITY_FLAG = {
    'Argentine': '🇦🇷', 'Italian': '🇮🇹', 'British': '🇬🇧', 'American': '🇺🇸',
    'Brazilian': '🇧🇷', 'Austrian': '🇦🇹', 'German': '🇩🇪', 'Finnish': '🇫🇮',
    'French': '🇫🇷', 'Australian': '🇦🇺', 'Dutch': '🇳🇱', 'Canadian': '🇨🇦',
    'Spanish': '🇪🇸', 'New Zealander': '🇳🇿', 'South African': '🇿🇦',
    'Mexican': '🇲🇽', 'Monégasque': '🇲🇨',
};

// All-time records to compute relative bar widths
const ALL_TIME_MAX = { wins: 105, poles: 104, podiums: 197, races: 400, fastestLaps: 77 };

function AnimatedStat({ value, label, suffix = '' }) {
    const [count, ref] = useCountUp(value);
    return (
        <div ref={ref} className="stat-box" style={{ position: 'relative', overflow: 'hidden' }}>
            <div className="stat-value" style={{ fontSize: '32px' }}>{count}{suffix}</div>
            <div className="stat-label">{label}</div>
        </div>
    );
}

function StatBar({ label, value, maxValue, color = 'var(--f1-red)' }) {
    const [width, setWidth] = useState(0);
    const pct = Math.min((value / maxValue) * 100, 100);

    useEffect(() => {
        const t = setTimeout(() => setWidth(pct), 200);
        return () => clearTimeout(t);
    }, [pct]);

    return (
        <div style={{ marginBottom: '16px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{label}</span>
                <span style={{ fontSize: '13px', fontWeight: 700, color: 'white' }}>{value}</span>
            </div>
            <div style={{ height: '6px', background: 'rgba(255,255,255,0.06)', borderRadius: '3px', overflow: 'hidden' }}>
                <div style={{
                    height: '100%', borderRadius: '3px',
                    background: `linear-gradient(90deg, ${color}, ${color}cc)`,
                    width: `${width}%`,
                    transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
                    boxShadow: `0 0 8px ${color}60`,
                }} />
            </div>
        </div>
    );
}

export default function DriverDetail() {
    const { id } = useParams();
    const [driver, setDriver] = useState(null);
    const [loading, setLoading] = useState(true);
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        getDriver(id).then(r => setDriver(r.data)).catch(() => setDriver(null)).finally(() => setLoading(false));
    }, [id]);

    const imgSrc = useWikiImage(driver?.wikiTitle || driver?.name || '', driver?.image || '');

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;
    if (!driver) return (
        <div className="page">
            <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
                <h2>Driver not found</h2>
                <Link to="/drivers" className="btn btn-primary" style={{ marginTop: '24px' }}>← Back to Drivers</Link>
            </div>
        </div>
    );

    const flag = NATIONALITY_FLAG[driver.nationality] || '🏁';
    const hue = driver.name.charCodeAt(0) * 37 % 360;

    return (
        <div className="page">
            {/* Hero with portrait */}
            <div style={{
                position: 'relative', overflow: 'hidden',
                background: `linear-gradient(135deg, hsl(${hue},40%,6%) 0%, var(--bg-dark) 60%)`,
                borderBottom: '1px solid var(--border)',
                paddingTop: '64px', minHeight: '380px',
            }}>
                {/* Background portrait (blurred) */}
                {imgSrc && !imgError && (
                    <div style={{
                        position: 'absolute', right: 0, top: 0, bottom: 0, width: '50%',
                        backgroundImage: `url(${imgSrc})`,
                        backgroundSize: 'cover', backgroundPosition: 'top center',
                        maskImage: 'linear-gradient(to left, rgba(0,0,0,0.5) 30%, transparent 100%)',
                        WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.5) 30%, transparent 100%)',
                        filter: 'brightness(0.5)',
                    }} />
                )}

                <div className="container" style={{ position: 'relative', zIndex: 2, padding: '48px 24px 56px', display: 'flex', gap: '40px', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    {/* Portrait Image */}
                    <div style={{
                        width: 140, height: 170, borderRadius: '12px', overflow: 'hidden', flexShrink: 0,
                        border: `3px solid ${driver.championships > 0 ? 'var(--f1-red)' : 'rgba(255,255,255,0.1)'}`,
                        background: `hsl(${hue},40%,12%)`,
                        boxShadow: driver.championships > 0 ? '0 0 30px rgba(232,0,45,0.3)' : '0 8px 32px rgba(0,0,0,0.5)',
                    }}>
                        {imgSrc && !imgError ? (
                            <img src={imgSrc} alt={driver.name} onError={() => setImgError(true)}
                                style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top center' }} />
                        ) : (
                            <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '56px', fontWeight: 900, color: `hsl(${hue},60%,60%)` }}>
                                {driver.name.charAt(0)}
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div style={{ flex: 1, minWidth: '260px' }}>
                        <Link to="/drivers" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '13px', display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '20px' }}>
                            ← All Drivers
                        </Link>
                        <div style={{ display: 'flex', gap: '8px', marginBottom: '12px', flexWrap: 'wrap' }}>
                            {driver.championships > 0 && <span className="badge badge-red">🏆 {driver.championships}× World Champion</span>}
                            {driver.isActive && <span className="badge badge-green">Active 2026</span>}
                            {driver.abbreviation && <span className="badge badge-gray" style={{ fontFamily: 'monospace', letterSpacing: '0.1em' }}>{driver.abbreviation}</span>}
                        </div>
                        <h1 style={{ fontSize: 'clamp(28px, 5vw, 52px)', fontWeight: 900, marginBottom: '10px', letterSpacing: '-0.03em' }}>{driver.name}</h1>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '15px', display: 'flex', gap: '20px', flexWrap: 'wrap', marginBottom: '20px' }}>
                            <span style={{ fontSize: '20px' }}>{flag} <span style={{ fontSize: '15px' }}>{driver.nationality}</span></span>
                            {driver.dateOfBirth && <span>Born {driver.dateOfBirth}</span>}
                            {driver.dateOfDeath && <span style={{ color: '#888' }}>Died {driver.dateOfDeath}</span>}
                        </div>
                        <div style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>
                            Career: <strong style={{ color: 'white' }}>{driver.firstRace}–{driver.lastRace || 'present'}</strong>
                            {driver.number && <span style={{ marginLeft: '16px' }}>Car #{driver.number}</span>}
                        </div>
                    </div>

                    {/* Big championship count */}
                    {driver.championships > 0 && (
                        <div style={{ textAlign: 'center', flexShrink: 0 }}>
                            <div style={{ fontSize: '80px', fontWeight: 900, color: 'var(--f1-red)', lineHeight: 1, textShadow: '0 0 40px rgba(232,0,45,0.4)' }}>{driver.championships}</div>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.12em', marginTop: '4px' }}>World Title{driver.championships > 1 ? 's' : ''}</div>
                            <div style={{ marginTop: '8px', display: 'flex', gap: '4px', flexWrap: 'wrap', justifyContent: 'center' }}>
                                {driver.championshipYears?.map(y => (
                                    <Link key={y} to={`/seasons/${y}`} style={{ fontSize: '11px', fontWeight: 700, padding: '3px 8px', borderRadius: '4px', background: 'rgba(232,0,45,0.15)', color: 'var(--f1-red)', border: '1px solid rgba(232,0,45,0.3)', textDecoration: 'none' }}>{y}</Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="container" style={{ paddingTop: '40px' }}>
                {/* Animated stats */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: '12px', marginBottom: '40px' }}>
                    <AnimatedStat value={driver.races} label="Grand Prix" />
                    <AnimatedStat value={driver.wins} label="Wins" />
                    <AnimatedStat value={driver.podiums} label="Podiums" />
                    <AnimatedStat value={driver.poles} label="Pole Positions" />
                    <AnimatedStat value={driver.fastestLaps} label="Fastest Laps" />
                    <AnimatedStat value={Math.round(driver.wins / Math.max(driver.races, 1) * 100)} label="Win Rate" suffix="%" />
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '24px' }}>
                    {/* Performance bars */}
                    <div className="card" style={{ padding: '28px' }}>
                        <h3 style={{ fontSize: '16px', marginBottom: '24px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Performance vs All-Time Records</h3>
                        <StatBar label="Race Wins" value={driver.wins} maxValue={ALL_TIME_MAX.wins} />
                        <StatBar label="Pole Positions" value={driver.poles} maxValue={ALL_TIME_MAX.poles} />
                        <StatBar label="Podiums" value={driver.podiums} maxValue={ALL_TIME_MAX.podiums} />
                        <StatBar label="Races Entered" value={driver.races} maxValue={ALL_TIME_MAX.races} color="#4488ff" />
                        <StatBar label="Fastest Laps" value={driver.fastestLaps} maxValue={ALL_TIME_MAX.fastestLaps} color="#00c864" />
                    </div>

                    {/* Teams & career */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {driver.teams?.length > 0 && (
                            <div className="card" style={{ padding: '24px', flex: '1' }}>
                                <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Teams</h3>
                                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                                    {driver.teams.map(t => (
                                        <span key={t} className="badge badge-gray" style={{ padding: '6px 14px', fontSize: '13px', cursor: 'pointer' }}>{t}</span>
                                    ))}
                                </div>
                            </div>
                        )}
                        <div className="card" style={{ padding: '24px', flex: '1' }}>
                            <h3 style={{ fontSize: '16px', marginBottom: '16px' }}>Career Summary</h3>
                            {[
                                { label: 'Seasons', value: driver.lastRace ? driver.lastRace - driver.firstRace + 1 : '—' },
                                { label: 'Points per Race', value: driver.races > 0 ? (driver.careerPoints / driver.races).toFixed(1) : '—' },
                                { label: 'Podium Rate', value: `${((driver.podiums / Math.max(driver.races, 1)) * 100).toFixed(0)}%` },
                            ].map(s => (
                                <div key={s.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0', borderBottom: '1px solid var(--border)' }}>
                                    <span style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>{s.label}</span>
                                    <span style={{ fontWeight: 700 }}>{s.value}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bio */}
                {driver.bio && (
                    <div className="card" style={{ padding: '28px', marginBottom: '40px' }}>
                        <h3 style={{ marginBottom: '16px' }}>Biography</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.85', fontSize: '15px' }}>{driver.bio}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
