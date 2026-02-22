import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
    return (
        <div className="page" style={{ background: 'var(--bg-dark)', minHeight: '100vh', paddingTop: '80px' }}>
            <div className="container" style={{ maxWidth: '1000px' }}>
                <div style={{ display: 'flex', gap: '60px', alignItems: 'center', flexWrap: 'wrap-reverse', padding: '40px 0' }}>

                    {/* Bio Section */}
                    <div style={{ flex: 1, minWidth: '320px' }}>
                        <div className="badge badge-red" style={{ marginBottom: '20px', display: 'inline-block' }}>THE CREATOR</div>
                        <h1 style={{ fontSize: 'clamp(40px, 6vw, 64px)', fontWeight: 900, marginBottom: '16px', letterSpacing: '-0.02em' }}>
                            PREM
                        </h1>
                        <p style={{ fontSize: '20px', color: 'var(--f1-red)', fontWeight: 700, marginBottom: '24px' }}>
                            RNS Institute of Technology, Bangalore
                        </p>

                        <div style={{ color: 'var(--text-secondary)', fontSize: '18px', lineHeight: '1.8', marginBottom: '32px' }}>
                            <p style={{ marginBottom: '16px' }}>
                                A passionate developer and Formula 1 enthusiast, Prem built this platform to bring the rich history of the pinnacle of motorsport to fans worldwide.
                            </p>
                            <p>
                                From the legendary 1950 British Grand Prix to the cutting-edge 2026 ground-effect era, this website is a tribute to the speed, technology, and drama that defines Formula 1.
                            </p>
                        </div>

                        <div style={{ display: 'flex', gap: '16px' }}>
                            <Link to="/seasons" className="btn btn-primary">Explore History</Link>
                            <a href="https://www.rnsit.ac.in/" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                RNSIT Official
                            </a>
                        </div>
                    </div>

                    {/* Image Section */}
                    <div style={{ flex: '0 0 380px', position: 'relative' }}>
                        <div style={{
                            position: 'absolute', inset: '-15px', border: '2px solid var(--f1-red)',
                            borderRadius: '24px', opacity: 0.3, zIndex: 0,
                            transform: 'translate(10px, 10px)'
                        }} />
                        <div style={{
                            width: '100%', aspectRatio: '1/1', borderRadius: '20px', overflow: 'hidden',
                            border: '4px solid rgba(255,255,255,0.05)', boxShadow: '0 20px 40px rgba(0,0,0,0.6)',
                            position: 'relative', zIndex: 1, background: 'var(--bg-card)'
                        }}>
                            <img
                                src="/media/images/creator-prem.png"
                                alt="Prem - Creator of F1 History"
                                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                onError={(e) => {
                                    e.target.src = "https://via.placeholder.com/400?text=Prem";
                                }}
                            />
                        </div>
                        {/* Decorative elements */}
                        <div style={{
                            position: 'absolute', bottom: '-20px', right: '-20px',
                            width: '100px', height: '100px',
                            background: 'radial-gradient(circle, var(--f1-red) 0%, transparent 70%)',
                            opacity: 0.4, zIndex: 0, filter: 'blur(15px)'
                        }} />
                    </div>
                </div>

                {/* Fun Stats or Quote */}
                <div className="card" style={{ marginTop: '60px', padding: '40px', textAlign: 'center', borderLeft: '4px solid var(--f1-red)' }}>
                    <h3 style={{ fontSize: '24px', fontStyle: 'italic', color: 'white', marginBottom: '8px' }}>
                        "Motor racing is a passion, not just a sport."
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                        The Vision Behind the Platform
                    </p>
                </div>
            </div>
        </div>
    );
}
