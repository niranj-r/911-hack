import React, { useEffect, useRef } from 'react';

const ActionFeed = () => {
    const feedRef = useRef(null);

    const actions = [
        { time: '14:32:15', text: 'HVAC optimization applied to Zone A - Temperature reduced by 2°C', type: 'optimization' },
        { time: '14:31:48', text: 'Solar panel efficiency increased by 3.2% - Peak output detected', type: 'success' },
        { time: '14:31:22', text: 'Lighting schedule adjusted for Conference Room B - 15% energy saved', type: 'optimization' },
        { time: '14:30:55', text: 'Predictive maintenance alert: Chiller unit requires inspection in 7 days', type: 'alert' },
        { time: '14:30:12', text: 'AI model updated with latest weather forecast data', type: 'info' },
        { time: '14:29:45', text: 'Energy consumption reduced by 8% compared to baseline', type: 'success' },
        { time: '14:29:18', text: 'Occupancy detected in Floor 3 - Adjusting climate control', type: 'optimization' },
        { time: '14:28:52', text: 'Battery storage charged to 85% - Grid export initiated', type: 'info' }
    ];

    useEffect(() => {
        if (feedRef.current) {
            feedRef.current.scrollTop = 0;
        }
    }, []);

    return (
        <div className="action-feed glass-card">
            <div className="section-header">
                <div>
                    <h2 className="section-title">Live Action Feed</h2>
                    <p className="section-subtitle">Real-time AI decisions</p>
                </div>
            </div>

            <div className="action-feed-content" ref={feedRef}>
                {actions.map((action, index) => (
                    <div key={index} className="action-item" style={{
                        animation: `slideIn 0.3s ease-out ${index * 0.05}s backwards`
                    }}>
                        <div className="action-time">{action.time}</div>
                        <div className="action-text">{action.text}</div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ActionFeed;
