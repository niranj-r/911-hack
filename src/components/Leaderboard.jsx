import React from 'react';

const Leaderboard = () => {
    const rankings = [
        { rank: 1, name: 'Building A - North Wing', score: '98.5' },
        { rank: 2, name: 'Building C - Solar Array', score: '96.2' },
        { rank: 3, name: 'Building B - Main Campus', score: '94.8' },
        { rank: 4, name: 'Building D - Research Lab', score: '92.1' },
        { rank: 5, name: 'Building E - Admin Block', score: '89.7' }
    ];

    return (
        <div className="leaderboard glass-card">
            <div className="section-header">
                <div>
                    <h2 className="section-title">Efficiency Leaderboard</h2>
                    <p className="section-subtitle">Top performing zones</p>
                </div>
            </div>

            <div>
                {rankings.map((item, index) => (
                    <div
                        key={index}
                        className="leaderboard-item"
                        style={{
                            animation: `slideIn 0.4s ease-out ${index * 0.1}s backwards`
                        }}
                    >
                        <div className="leaderboard-rank">
                            {item.rank === 1 && '🥇'}
                            {item.rank === 2 && '🥈'}
                            {item.rank === 3 && '🥉'}
                            {item.rank > 3 && `#${item.rank}`}
                        </div>
                        <div className="leaderboard-name">{item.name}</div>
                        <div className="leaderboard-score">{item.score}</div>
                    </div>
                ))}
            </div>

            <div style={{
                marginTop: 'var(--spacing-lg)',
                padding: 'var(--spacing-md)',
                background: 'rgba(255, 36, 36, 0.1)',
                border: '1px solid var(--accent-primary)',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'center',
                fontSize: '0.875rem'
            }}>
                <span className="text-muted">Campus Average: </span>
                <span className="text-accent font-mono" style={{ fontWeight: '600' }}>94.3</span>
            </div>
        </div>
    );
};

export default Leaderboard;
