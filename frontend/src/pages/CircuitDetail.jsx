import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCircuit } from '../api/api';

export default function CircuitDetail() {
    const { id } = useParams();
    const [circuit, setCircuit] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getCircuit(id).then(r => setCircuit(r.data)).catch(() => setCircuit(null)).finally(() => setLoading(false));
    }, [id]);

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;
    if (!circuit) return (
        <div className="page">
            <div className="container" style={{ textAlign: 'center', padding: '100px 0' }}>
                <h2>Circuit not found</h2>
                <Link to="/circuits" className="btn btn-primary" style={{ marginTop: '24px' }}>← Back to Circuits</Link>
            </div>
        </div>
    );

    const FLAG_MAP = { 'GB': '🇬🇧', 'MC': '🇲🇨', 'BE': '🇧🇪', 'IT': '🇮🇹', 'DE': '🇩🇪', 'US': '🇺🇸', 'FR': '🇫🇷', 'CH': '🇨🇭', 'ES': '🇪🇸', 'NL': '🇳🇱', 'AR': '🇦🇷', 'HU': '🇭🇺', 'JP': '🇯🇵', 'MX': '🇲🇽', 'CA': '🇨🇦', 'BR': '🇧🇷', 'BH': '🇧🇭', 'CN': '🇨🇳', 'MY': '🇲🇾', 'TR': '🇹🇷', 'SG': '🇸🇬', 'AE': '🇦🇪', 'AZ': '🇦🇿', 'SA': '🇸🇦', 'QA': '🇶🇦', 'AT': '🇦🇹', 'PT': '🇵🇹' };
    const flag = FLAG_MAP[circuit.countryCode] || '🏁';

    return (
        <div className="page">
            <div style={{ background: 'linear-gradient(135deg, rgba(232,0,45,0.08), transparent 60%), var(--bg-dark)', borderBottom: '1px solid var(--border)', padding: '60px 0 40px' }}>
                <div className="container">
                    <Link to="/circuits" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '14px' }}>← Circuits</Link>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '24px', marginTop: '16px', flexWrap: 'wrap' }}>
                        <div style={{ fontSize: '64px' }}>{flag}</div>
                        <div>
                            <div style={{ display: 'flex', gap: '8px', marginBottom: '10px', flexWrap: 'wrap' }}>
                                <span className={`badge ${circuit.isActive ? 'badge-green' : 'badge-gray'}`}>{circuit.isActive ? 'Active Circuit' : 'Historic Venue'}</span>
                                {circuit.firstGrandPrix && <span className="badge badge-gray">Since {circuit.firstGrandPrix}</span>}
                            </div>
                            <h1 style={{ fontSize: 'clamp(24px, 4vw, 48px)', fontWeight: 900, marginBottom: '8px' }}>{circuit.name}</h1>
                            <div style={{ color: 'var(--text-secondary)', fontSize: '15px' }}>{circuit.city}, {circuit.country}</div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container" style={{ paddingTop: '40px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: '12px', marginBottom: '40px' }}>
                    {[
                        { val: circuit.length ? `${circuit.length} km` : '—', lbl: 'Circuit Length' },
                        { val: circuit.laps || '—', lbl: 'Race Laps' },
                        { val: circuit.corners || '—', lbl: 'Corners' },
                        { val: circuit.drsZones || '—', lbl: 'DRS Zones' },
                        { val: circuit.firstGrandPrix, lbl: 'First GP' },
                    ].map(s => (
                        <div key={s.lbl} className="stat-box">
                            <div className="stat-value" style={{ fontSize: '24px' }}>{s.val}</div>
                            <div className="stat-label">{s.lbl}</div>
                        </div>
                    ))}
                </div>

                {circuit.lapRecord && (
                    <div className="card" style={{ padding: '24px', marginBottom: '24px', background: 'linear-gradient(135deg, rgba(232,0,45,0.08), var(--bg-card))' }}>
                        <h3 style={{ marginBottom: '16px', fontSize: '18px' }}>🏁 Official Lap Record</h3>
                        <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap' }}>
                            <div>
                                <div style={{ fontSize: '36px', fontWeight: 900, color: 'var(--f1-red)', fontFamily: 'monospace' }}>{circuit.lapRecord}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>Lap Time</div>
                            </div>
                            <div>
                                <div style={{ fontSize: '24px', fontWeight: 800 }}>{circuit.lapRecordDriver}</div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '12px', textTransform: 'uppercase', letterSpacing: '0.1em', marginTop: '4px' }}>{circuit.lapRecordYear}</div>
                            </div>
                        </div>
                    </div>
                )}

                {circuit.description && (
                    <div className="card" style={{ padding: '28px' }}>
                        <h3 style={{ marginBottom: '16px' }}>About {circuit.shortName || circuit.name}</h3>
                        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.8', fontSize: '15px' }}>{circuit.description}</p>
                    </div>
                )}
            </div>
        </div>
    );
}
