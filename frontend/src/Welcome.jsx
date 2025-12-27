import React from 'react';
import { useNavigate } from 'react-router-dom';

const Welcome = () => {
    const navigate = useNavigate();

    return (
        <div className="welcome-container">
            <nav className="welcome-nav">
                <div className="nav-logo">VoteApp</div>
                <div className="nav-links">
                    <button className="nav-link">About</button>
                    <button className="nav-link">Login</button>
                </div>
            </nav>

            <div className="welcome-content">
                <h1 className="welcome-title">Welcome to VoteApp</h1>
                <p className="welcome-subtitle">
                    The fastest way to create polls and get answers.
                    Real-time, simple, and anonymous.
                </p>
                <div className="welcome-features">
                    <div className="feature-item">
                        <span className="feature-icon">⚡</span>
                        <span>Instant Creation</span>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">🔒</span>
                        <span>Secure Voting</span>
                    </div>
                    <div className="feature-item">
                        <span className="feature-icon">📊</span>
                        <span>Live Results</span>
                    </div>
                </div>

                <div className="action-buttons">
                    <button
                        className="btn-primary btn-large"
                        onClick={() => navigate('/create')}
                    >
                        Create Poll 🚀
                    </button>
                    <button
                        className="btn-secondary btn-large"
                        onClick={() => navigate('/polls')}
                    >
                        View Polls 👀
                    </button>
                </div>
            </div>

            <footer className="welcome-footer">
                <p>&copy; 2025 VoteApp. All rights reserved.</p>
                <div className="footer-links">
                    <span>Privacy</span>
                    <span>Terms</span>
                    <span>Contact</span>
                </div>
            </footer>
        </div>
    );
};

export default Welcome;
