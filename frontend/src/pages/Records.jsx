import React, { useEffect, useState } from 'react';
import { getRecords, getTopDrivers } from '../api/api';

function TopDriversTable({ stat, label }) {
    const [data, setData] = useState([]);
    useEffect(() => {
        getTopDrivers(stat, 10).then(r => setData(r.data)).catch(() => { });
    }, [stat]);

    const POS_COLORS = { 0: 'var(--gold)', 1: 'var(--silver)', 2: 'var(--bronze)' };

    return (
        <div className="card" style={{ overflow: 'auto' }}>
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontWeight: 700 }}>Most {label}</span>
            </div>
            <table className="f1-table">
                <thead><tr><th>#</th><th>Driver</th><th>{label}</th></tr></thead>
                <tbody>
                    {data.map((d, i) => (
                        <tr key={d._id || d.driverId}>
                            <td style={{ color: POS_COLORS[i] || 'var(--text-secondary)', fontWeight: i < 3 ? 800 : 400 }}>{i + 1}</td>
                            <td><strong>{d.name}</strong><br /><span style={{ color: 'var(--text-secondary)', fontSize: '11px' }}>{d.nationality}</span></td>
                            <td><strong style={{ fontSize: '18px', color: i === 0 ? 'var(--f1-red)' : 'white' }}>{d[stat]}</strong></td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default function Records() {
    const [records, setRecords] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getRecords().then(r => setRecords(r.data)).finally(() => setLoading(false));
    }, []);

    if (loading) return <div className="page"><div className="spinner-wrap"><div className="spinner" /></div></div>;

    const allTimeRecords = [
        { label: 'Most Race Wins', driver: 'Lewis Hamilton', value: '103', sub: '(All-time record)' },
        { label: 'Most Championships', driver: 'Hamilton & Schumacher', value: '7', sub: 'Each' },
        { label: 'Most Pole Positions', driver: 'Lewis Hamilton', value: '104', sub: 'Poles' },
        { label: 'Most Podiums', driver: 'Lewis Hamilton', value: '197', sub: 'Podiums' },
        { label: 'Most Starts', driver: 'Fernando Alonso', value: '400+', sub: 'Race starts' },
        { label: 'Most Constructor Wins', driver: 'Ferrari', value: '248', sub: 'Wins (Constructor)' },
        { label: 'Most Constructor Titles', driver: 'Ferrari', value: '16', sub: "WCC Titles" },
        { label: 'Youngest Champion', driver: 'Sebastian Vettel', value: '23', sub: 'Years old (2010)' },
        { label: 'First World Champion', driver: 'Giuseppe Farina', value: '1950', sub: 'Alfa Romeo' },
        { label: 'Consecutive Titles Record', driver: 'Vettel / Verstappen', value: '4', sub: 'Consecutive championships' },
    ];

    return (
        <div className="page">
            <div className="page-header">
                <div className="container">
                    <div className="hero-tag" style={{ marginBottom: '16px' }}>All-Time Statistics</div>
                    <h1>F1 <span style={{ color: 'var(--f1-red)' }}>Records</span></h1>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>The greatest achievements in Formula 1 history</p>
                </div>
            </div>

            <div className="container">
                {/* Headline records */}
                <section className="section" style={{ paddingTop: 0 }}>
                    <h2 className="section-title" style={{ marginBottom: '24px' }}>All-Time <span>Records</span></h2>
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '16px' }}>
                        {allTimeRecords.map(r => (
                            <div key={r.label} className="card" style={{ padding: '24px' }}>
                                <div style={{ fontSize: '12px', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '8px' }}>{r.label}</div>
                                <div style={{ fontSize: '36px', fontWeight: 900, color: 'var(--f1-red)', lineHeight: 1, marginBottom: '6px' }}>{r.value}</div>
                                <div style={{ fontWeight: 700, fontSize: '15px', marginBottom: '4px' }}>{r.driver}</div>
                                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>{r.sub}</div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Live tables from API */}
                <section className="section">
                    <h2 className="section-title" style={{ marginBottom: '24px' }}>Driver <span>Rankings</span></h2>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                        <TopDriversTable stat="wins" label="Wins" />
                        <TopDriversTable stat="championships" label="Championships" />
                        <TopDriversTable stat="poles" label="Pole Positions" />
                        <TopDriversTable stat="podiums" label="Podiums" />
                    </div>
                </section>

                {/* Era champions timeline */}
                <section className="section">
                    <h2 className="section-title" style={{ marginBottom: '24px' }}>Championship <span>Eras</span></h2>
                    <div className="card" style={{ padding: '32px' }}>
                        {[
                            { era: '1950 – 1957', label: 'Fangio Era', desc: 'Juan Manuel Fangio dominated early F1 with five World Championships, winning with four different constructors.' },
                            { era: '1958 – 1965', label: 'British Invasion', desc: 'British drivers and teams rose to prominence. Mike Hawthorn, Jack Brabham, Jim Clark, and Graham Hill collected titles.' },
                            { era: '1966 – 1977', label: 'Three-Litre Era', desc: 'Jackie Stewart, Emerson Fittipaldi, and Niki Lauda prevailed. Lauda\'s near-fatal crash at the Nürburgring shocked the world.' },
                            { era: '1978 – 1988', label: 'Ground Effect & Turbo', desc: 'The Lotus 78/79 ground effect revolution. Turbo engines arrived. The McLaren-Honda era began.' },
                            { era: '1988 – 1993', label: 'Senna vs Prost', desc: 'The greatest rivalry in F1 history. Senna won 3 titles with McLaren; Prost won 4 in this era.' },
                            { era: '1994 – 2000', label: 'Post-Senna & Schumi Arrives', desc: 'After Senna\'s tragedy at Imola 1994, Schumacher began his rise to dominance.' },
                            { era: '2000 – 2004', label: 'Schumacher Dominance', desc: 'Ferrari and Schumacher were untouchable. Five consecutive titles, 13 wins in a season in 2004.' },
                            { era: '2005 – 2013', label: 'Alonso to Vettel', desc: 'Alonso, Räikkönen, Hamilton, Button, and Vettel each had their moment. Red Bull dominated 2010-13.' },
                            { era: '2014 – 2021', label: 'Mercedes Hybrid Era', desc: 'The most dominant team in F1 history. Eight consecutive Constructors\' Championships. Hamilton matched Schumacher\'s 7 titles.' },
                            { era: '2022 – present', label: 'Ground Effect Returns', desc: 'New technical regulations reset the order. Red Bull dominant in 2022-24, McLaren challenging in 2025-26.' },
                        ].map(era => (
                            <div key={era.era} style={{ display: 'flex', gap: '24px', marginBottom: '24px', paddingBottom: '24px', borderBottom: '1px solid var(--border)' }}>
                                <div style={{ width: '140px', flexShrink: 0 }}>
                                    <div style={{ color: 'var(--f1-red)', fontWeight: 800, fontSize: '13px', marginBottom: '4px' }}>{era.era}</div>
                                    <div style={{ fontWeight: 700, fontSize: '14px' }}>{era.label}</div>
                                </div>
                                <div style={{ color: 'var(--text-secondary)', fontSize: '14px', lineHeight: '1.7' }}>{era.desc}</div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
