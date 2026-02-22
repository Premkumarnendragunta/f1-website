import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer style={{
            borderTop: '1px solid rgba(255,255,255,0.06)',
            padding: '40px 0',
            marginTop: '80px',
            background: 'var(--bg-dark)',
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                <div>
                    <div style={{ fontSize: '24px', fontWeight: 900, color: 'var(--f1-red)', letterSpacing: '-0.04em', marginBottom: '6px' }}>F1<span style={{ color: 'white' }}>History</span></div>
                    <div style={{ color: 'var(--text-secondary)', fontSize: '13px' }}>Every season. Every champion. 1950 – 2026.</div>
                </div>
                <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap' }}>
                    {[['/', 'Home'], ['/seasons', 'Seasons'], ['/drivers', 'Drivers'], ['/constructors', 'Constructors'], ['/circuits', 'Circuits'], ['/records', 'Records']].map(([path, label]) => (
                        <Link key={path} to={path} style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '13px', transition: 'color 0.2s' }}
                            onMouseEnter={e => e.target.style.color = 'white'}
                            onMouseLeave={e => e.target.style.color = 'var(--text-secondary)'}
                        >{label}</Link>
                    ))}
                </div>
                <div style={{ color: 'var(--text-muted)', fontSize: '12px' }}>© 2026 F1History · For fans, by fans</div>
            </div>
        </footer>
    );
}
