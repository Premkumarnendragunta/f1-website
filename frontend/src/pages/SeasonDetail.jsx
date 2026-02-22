import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getSeason } from '../api/api';

const POS_STYLE = { 1: 'pos-1', 2: 'pos-2', 3: 'pos-3' };

export default function SeasonDetail() {
    const { year } = useParams();
    const [season, setSeason] = useState(null);
    const [loading, setLoading] = useState(true);
    const [tab, setTab] = useState('standings');

    useEffect(() => {
        getSeason(year)
            .then(r => setSeason(r.data))
            .catch(() => setSeason(null))
            .finally(() => setLoading(false));
    }, [year]);

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;
    if (!season) return (
        <div className="page">
            <div className="container" style={{ padding: '80px 0', textAlign: 'center' }}>
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>🏁</div>
                <h2>No data available for {year}</h2>
                <Link to="/seasons" className="btn btn-primary" style={{ marginTop: '24px' }}>← Back to Seasons</Link>
            </div>
        </div>
    );

    const tabs = ['standings', 'races'];
    if (season.driverStandings?.length === 0 && season.races?.length === 0) tabs.length = 0;

    return (
        <div className="page">
            <div className="page-header">
                <div className="container">
                    <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                        <Link to="/seasons" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>← Seasons</Link>
                        <span style={{ color: 'var(--text-muted)' }}>/</span>
                        <span style={{ color: 'white', fontSize: '14px' }}>{year}</span>
                    </div>
                    <h1><span style={{ color: 'var(--f1-red)' }}>{year}</span> Formula 1 Season</h1>
                </div>
            </div>

            <div className="container">
                {/* Summary cards */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '16px', marginBottom: '40px' }}>
                    {[
                        { label: "Drivers' Champion", value: season.champion || 'TBD', icon: '🏆' },
                        { label: "Constructors' Champion", value: season.constructorChampion || 'TBD', icon: '🏗️' },
                        { label: 'Rounds', value: season.rounds, icon: '🔢' },
                    ].map(s => (
                        <div key={s.label} className="stat-box" style={{ textAlign: 'left', padding: '20px' }}>
                            <div style={{ fontSize: '24px', marginBottom: '8px' }}>{s.icon}</div>
                            <div style={{ fontWeight: 700, fontSize: '16px', marginBottom: '4px' }}>{s.value}</div>
                            <div className="stat-label">{s.label}</div>
                        </div>
                    ))}
                </div>

                {/* Tabs */}
                {tabs.length > 0 && (
                    <>
                        <div style={{ display: 'flex', gap: '4px', marginBottom: '24px', borderBottom: '1px solid var(--border)', paddingBottom: '0' }}>
                            {tabs.map(t => (
                                <button key={t} onClick={() => setTab(t)} style={{
                                    background: 'none', border: 'none', padding: '12px 20px',
                                    color: tab === t ? 'white' : 'var(--text-secondary)',
                                    fontWeight: tab === t ? 700 : 400, cursor: 'pointer', fontSize: '14px',
                                    borderBottom: tab === t ? '2px solid var(--f1-red)' : '2px solid transparent',
                                    marginBottom: '-1px', transition: 'all 0.2s',
                                }}>{t.charAt(0).toUpperCase() + t.slice(1)}</button>
                            ))}
                        </div>

                        {tab === 'standings' && season.driverStandings?.length > 0 && (
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                                <div className="card" style={{ overflow: 'auto' }}>
                                    <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>Drivers' Standings</div>
                                    <table className="f1-table">
                                        <thead><tr><th>Pos</th><th>Driver</th><th>Team</th><th>Pts</th><th>W</th></tr></thead>
                                        <tbody>
                                            {season.driverStandings.map(d => (
                                                <tr key={d.position}>
                                                    <td className={POS_STYLE[d.position] || ''}>{d.position}</td>
                                                    <td><strong>{d.driverName}</strong></td>
                                                    <td style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{d.constructorName}</td>
                                                    <td><strong>{d.points}</strong></td>
                                                    <td>{d.wins}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                {season.constructorStandings?.length > 0 && (
                                    <div className="card" style={{ overflow: 'auto' }}>
                                        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', fontWeight: 700 }}>Constructors' Standings</div>
                                        <table className="f1-table">
                                            <thead><tr><th>Pos</th><th>Constructor</th><th>Pts</th><th>W</th></tr></thead>
                                            <tbody>
                                                {season.constructorStandings.map(c => (
                                                    <tr key={c.position}>
                                                        <td className={POS_STYLE[c.position] || ''}>{c.position}</td>
                                                        <td><strong>{c.constructorName}</strong></td>
                                                        <td><strong>{c.points}</strong></td>
                                                        <td>{c.wins}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                )}
                            </div>
                        )}

                        {tab === 'races' && season.races?.length > 0 && (
                            <div className="card" style={{ overflow: 'auto' }}>
                                <table className="f1-table">
                                    <thead><tr><th>#</th><th>Grand Prix</th><th>Circuit</th><th>Country</th><th>Winner</th><th>Date</th></tr></thead>
                                    <tbody>
                                        {season.races.map(r => (
                                            <tr key={r.round}>
                                                <td style={{ color: 'var(--text-secondary)' }}>{r.round}</td>
                                                <td><strong>{r.name}</strong></td>
                                                <td style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{r.circuit}</td>
                                                <td>{r.country}</td>
                                                <td>{r.winner || '—'}</td>
                                                <td style={{ color: 'var(--text-secondary)', fontSize: '12px' }}>{r.date}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}

                        {tabs.includes(tab) && !season.driverStandings?.length && !season.races?.length && (
                            <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
                                <div style={{ fontSize: '40px', marginBottom: '16px' }}>📊</div>
                                <p>Detailed data for this season is not yet available.</p>
                            </div>
                        )}
                    </>
                )}

                {tabs.length === 0 && (
                    <div style={{ textAlign: 'center', padding: '60px 0', color: 'var(--text-secondary)' }}>
                        <div style={{ fontSize: '40px', marginBottom: '16px' }}>📊</div>
                        <p>Detailed race-by-race data for this season is not yet available.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
