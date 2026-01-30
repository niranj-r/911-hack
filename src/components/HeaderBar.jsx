import React, { useState } from 'react';

const HeaderBar = () => {
    const [activeMode, setActiveMode] = useState('autonomous');
    const [carbonView, setCarbonView] = useState(false);

    return (
        <div className="header-bar glass-card">
            <div className="flex items-center justify-between">
                {/* Left: System Status */}
                <div className="flex items-center gap-lg">
                    <h1 style={{
                        fontSize: '1.5rem',
                        fontWeight: '700',
                        background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                    }}>
                        AEIP CONTROL
                    </h1>

                    <div className="status-indicator">
                        <span className="status-dot active"></span>
                        <span>Autonomous Mode: ACTIVE</span>
                    </div>
                </div>

                {/* Right: Control Buttons */}
                <div className="flex items-center gap-md">
                    <button
                        className={`btn ${activeMode === 'autonomous' ? 'btn-primary active' : 'btn-secondary'}`}
                        onClick={() => setActiveMode('autonomous')}
                    >
                        🤖 Activate AEIP
                    </button>

                    <button
                        className={`btn ${activeMode === 'demo' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setActiveMode('demo')}
                    >
                        ⚡ Demo Mode
                    </button>

                    <button
                        className={`btn ${carbonView ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => setCarbonView(!carbonView)}
                    >
                        🌱 Carbon View
                    </button>
                </div>
            </div>
        </div>
    );
};

export default HeaderBar;
