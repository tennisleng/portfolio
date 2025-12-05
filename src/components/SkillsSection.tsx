import { Project, LANGUAGE_COLORS } from '../types/github';
import './SkillsSection.css';

interface SkillsSectionProps {
    projects: Project[];
}

export function SkillsSection({ projects }: SkillsSectionProps) {
    // Calculate language statistics from projects
    const languageStats = projects.reduce((acc, project) => {
        if (project.language) {
            acc.set(project.language, (acc.get(project.language) || 0) + 1);
        }
        return acc;
    }, new Map<string, number>());

    const sortedLanguages = [...languageStats.entries()]
        .sort((a, b) => b[1] - a[1])
        .slice(0, 8);

    const maxCount = Math.max(...sortedLanguages.map(([, count]) => count));

    return (
        <section id="skills" className="section skills-section" aria-labelledby="skills-title">
            <div className="container">
                <header className="section-header">
                    <h2 id="skills-title" className="section-title">Tech Stack</h2>
                    <p className="section-subtitle">
                        Languages and technologies I work with
                    </p>
                </header>

                <div className="skills-grid">
                    {sortedLanguages.map(([language, count]) => {
                        const percentage = (count / maxCount) * 100;
                        const color = LANGUAGE_COLORS[language] || '#8b949e';

                        return (
                            <div key={language} className="skill-item">
                                <div className="skill-header">
                                    <span
                                        className="skill-dot"
                                        style={{ backgroundColor: color }}
                                        aria-hidden="true"
                                    />
                                    <span className="skill-name">{language}</span>
                                    <span className="skill-count">{count} projects</span>
                                </div>
                                <div className="skill-bar-bg" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={maxCount}>
                                    <div
                                        className="skill-bar-fill"
                                        style={{
                                            width: `${percentage}%`,
                                            backgroundColor: color
                                        }}
                                    />
                                </div>
                            </div>
                        );
                    })}
                </div>

                <div className="tech-categories">
                    <div className="tech-category">
                        <h3 className="tech-category-title">Frontend</h3>
                        <div className="tech-tags">
                            <span className="tech-tag">React</span>
                            <span className="tech-tag">TypeScript</span>
                            <span className="tech-tag">HTML/CSS</span>
                            <span className="tech-tag">JavaScript</span>
                        </div>
                    </div>

                    <div className="tech-category">
                        <h3 className="tech-category-title">Backend</h3>
                        <div className="tech-tags">
                            <span className="tech-tag">Python</span>
                            <span className="tech-tag">Node.js</span>
                            <span className="tech-tag">REST APIs</span>
                            <span className="tech-tag">SQL</span>
                        </div>
                    </div>

                    <div className="tech-category">
                        <h3 className="tech-category-title">Systems</h3>
                        <div className="tech-tags">
                            <span className="tech-tag">C++</span>
                            <span className="tech-tag">VHDL</span>
                            <span className="tech-tag">Git</span>
                            <span className="tech-tag">Linux</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
