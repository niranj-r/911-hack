import React from 'react';

const MetricsPanel = () => {
    const metrics = [
        {
            label: 'Energy Saved',
            value: '2,847',
            unit: 'kWh',
            change: '+12.5%',
            positive: true
        },
        {
            label: 'Cost Reduction',
            value: '$1,234',
            unit: '',
            change: '+8.3%',
            positive: true
        },
        {
            label: 'Carbon Offset',
            value: '1.2',
            unit: 'tons',
            change: '+15.7%',
            positive: true
        },
        {
            label: 'Efficiency Score',
            value: '94',
            unit: '%',
            change: '+3.2%',
            positive: true
        }
    ];

    return (
        <div className="metrics-panel glass-card">
            {metrics.map((metric, index) => (
                <div key={index} className="metric-card glass-card">
                    <div className="metric-label">{metric.label}</div>
                    <div className="metric-value">
                        {metric.value}
                        <span style={{ fontSize: '1rem', color: 'var(--text-secondary)', marginLeft: '4px' }}>
                            {metric.unit}
                        </span>
                    </div>
                    <div className={`metric-change ${metric.positive ? 'positive' : 'negative'}`}>
                        <span>{metric.positive ? '↑' : '↓'}</span>
                        <span>{metric.change}</span>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default MetricsPanel;
