import React from 'react';

const DigitalTwin = () => {
    return (
        <div className="digital-twin glass-card">
            <div className="section-header">
                <div>
                    <h2 className="section-title">Digital Twin</h2>
                    <p className="section-subtitle">Building Energy Model</p>
                </div>
            </div>

            <div style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                position: 'relative',
                overflow: 'hidden'
            }}>
                {/* Building Visualization */}
                <div style={{
                    width: '100%',
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'var(--spacing-md)'
                }}>
                    {/* Building Icon/Representation */}
                    <div style={{
                        width: '200px',
                        height: '280px',
                        background: 'linear-gradient(180deg, rgba(255, 36, 36, 0.1) 0%, rgba(45, 13, 25, 0.3) 100%)',
                        border: '2px solid var(--glass-border)',
                        borderRadius: 'var(--radius-md)',
                        position: 'relative',
                        boxShadow: 'var(--glow-red)',
                        animation: 'pulse 3s infinite'
                    }}>
                        {/* Floors */}
                        {[...Array(6)].map((_, i) => (
                            <div key={i} style={{
                                position: 'absolute',
                                bottom: `${i * 16.66}%`,
                                left: '10%',
                                right: '10%',
                                height: '2px',
                                background: 'rgba(255, 36, 36, 0.3)',
                                borderRadius: '1px'
                            }} />
                        ))}

                        {/* Windows */}
                        <div style={{
                            display: 'grid',
                            gridTemplateColumns: 'repeat(3, 1fr)',
                            gap: '12px',
                            padding: '20px',
                            height: '100%'
                        }}>
                            {[...Array(18)].map((_, i) => (
                                <div key={i} style={{
                                    background: i % 3 === 0 ? 'rgba(255, 36, 36, 0.4)' : 'rgba(209, 193, 165, 0.2)',
                                    borderRadius: '4px',
                                    border: '1px solid rgba(255, 255, 255, 0.1)'
                                }} />
                            ))}
                        </div>
                    </div>

                    {/* Status Indicators */}
                    <div style={{
                        display: 'flex',
                        gap: 'var(--spacing-lg)',
                        marginTop: 'var(--spacing-lg)'
                    }}>
                        <div style={{ textAlign: 'center' }}>
                            <div className="status-dot success" style={{ margin: '0 auto 8px' }}></div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>HVAC</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div className="status-dot active" style={{ margin: '0 auto 8px' }}></div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Lighting</div>
                        </div>
                        <div style={{ textAlign: 'center' }}>
                            <div className="status-dot success" style={{ margin: '0 auto 8px' }}></div>
                            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Solar</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DigitalTwin;
