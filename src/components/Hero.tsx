import { GitHubUser } from '../types/github';
import './Hero.css';

interface HeroProps {
    user: GitHubUser | null;
    projectCount: number;
    loading: boolean;
}

export function Hero({ user, projectCount, loading }: HeroProps) {
    if (loading) {
        return (
            <section className="hero section" aria-label="Profile loading">
                <div className="container hero-container">
                    <div className="hero-avatar skeleton" style={{ width: 150, height: 150, borderRadius: '50%' }} />
                    <div className="hero-content">
                        <div className="skeleton" style={{ width: '60%', height: 40, marginBottom: 16 }} />
                        <div className="skeleton" style={{ width: '80%', height: 24, marginBottom: 8 }} />
                        <div className="skeleton" style={{ width: '40%', height: 20 }} />
                    </div>
                </div>
            </section>
        );
    }

    return (
        <section className="hero section" aria-labelledby="hero-title">
            <div className="container hero-container">
                <div className="hero-avatar-wrapper">
                    <img
                        src={user?.avatar_url || '/avatar-placeholder.png'}
                        alt={`${user?.name || user?.login}'s profile photo`}
                        className="hero-avatar"
                        width={150}
                        height={150}
                    />
                    <div className="hero-status" aria-label="Available for opportunities">
                        <span className="hero-status-dot"></span>
                        Available
                    </div>
                </div>

                <div className="hero-content">
                    <h1 id="hero-title" className="hero-title">
                        Hi, I'm <span className="text-gradient">{user?.name || user?.login}</span>
                    </h1>

                    <p className="hero-subtitle">
                        Software Developer passionate about building impactful solutions
                    </p>

                    <div className="hero-stats" role="list" aria-label="GitHub statistics">
                        <div className="hero-stat" role="listitem">
                            <span className="hero-stat-value">{projectCount}</span>
                            <span className="hero-stat-label">Projects</span>
                        </div>
                        <div className="hero-stat" role="listitem">
                            <span className="hero-stat-value">{user?.followers || 0}</span>
                            <span className="hero-stat-label">Followers</span>
                        </div>
                        <div className="hero-stat" role="listitem">
                            <span className="hero-stat-value">{user?.public_repos || 0}</span>
                            <span className="hero-stat-label">Repositories</span>
                        </div>
                    </div>

                    <div className="hero-actions">
                        <a href="#projects" className="btn btn-primary">
                            View Projects
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                            </svg>
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            Contact Me
                        </a>
                    </div>
                </div>
            </div>

            {/* Decorative gradient background */}
            <div className="hero-bg" aria-hidden="true"></div>
        </section>
    );
}
