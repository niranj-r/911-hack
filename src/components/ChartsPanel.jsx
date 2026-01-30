import React from 'react';

const ChartsPanel = () => {
    // Simple bar chart visualization
    const energyData = [
        { hour: '00:00', value: 45 },
        { hour: '04:00', value: 35 },
        { hour: '08:00', value: 75 },
        { hour: '12:00', value: 85 },
        { hour: '16:00', value: 90 },
        { hour: '20:00', value: 65 },
        { hour: '23:00', value: 50 }
    ];

    const maxValue = Math.max(...energyData.map(d => d.value));

    return (
        <div className="charts-panel glass-card">
            <div className="section-header">
                <div>
                    <h2 className="section-title">Energy Consumption</h2>
                    <p className="section-subtitle">24-hour trend analysis</p>
                </div>
            </div>

            <div style={{
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-around',
                height: '250px',
                gap: 'var(--spacing-md)',
                padding: 'var(--spacing-lg) 0'
            }}>
                {energyData.map((data, index) => (
                    <div key={index} style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 'var(--spacing-sm)',
                        flex: 1
                    }}>
                        <div style={{
                            fontSize: '0.875rem',
                            fontFamily: 'var(--font-mono)',
                            color: 'var(--accent-primary)',
                            fontWeight: '600'
                        }}>
                            {data.value}%
                        </div>
                        <div style={{
                            width: '100%',
                            height: `${(data.value / maxValue) * 200}px`,
                            background: `linear-gradient(180deg, var(--accent-primary) 0%, var(--burgundy-brown) 100%)`,
                            borderRadius: 'var(--radius-sm)',
                            boxShadow: 'var(--glow-red)',
                            transition: 'all 0.3s ease',
                            animation: `slideIn 0.5s ease-out ${index * 0.1}s backwards`
                        }}></div>
                        <div style={{
                            fontSize: '0.75rem',
                            color: 'var(--text-muted)',
                            fontFamily: 'var(--font-mono)'
                        }}>
                            {data.hour}
                        </div>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: 'var(--spacing-lg)',
                padding: 'var(--spacing-md)',
                background: 'rgba(255, 255, 255, 0.03)',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                justifyContent: 'space-around',
                fontSize: '0.875rem'
            }}>
                <div>
                    <span className="text-muted">Peak: </span>
                    <span className="text-accent font-mono">90%</span>
                </div>
                <div>
                    <span className="text-muted">Average: </span>
                    <span className="text-sand font-mono">63.5%</span>
                </div>
                <div>
                    <span className="text-muted">Low: </span>
                    <span style={{ color: '#00FF88' }} className="font-mono">35%</span>
                </div>
            </div>
        </div>
    );
};

export default ChartsPanel;
