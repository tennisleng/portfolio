import { Project } from '../types/github';
import { formatDate } from '../services/github';
import './ProjectCard.css';

interface ProjectCardProps {
    project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
    return (
        <article className="project-card card" aria-labelledby={`project-${project.id}-title`}>
            <div className="project-card-header">
                <h3 id={`project-${project.id}-title`} className="project-card-title">
                    <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-card-link"
                    >
                        {project.displayName}
                        <svg
                            width="14"
                            height="14"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="project-card-external"
                            aria-hidden="true"
                        >
                            <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                    </a>
                </h3>

                {project.language && (
                    <span
                        className="project-card-language"
                        style={{ '--lang-color': project.languageColor } as React.CSSProperties}
                        aria-label={`Primary language: ${project.language}`}
                    >
                        <span className="project-card-language-dot" aria-hidden="true"></span>
                        {project.language}
                    </span>
                )}
            </div>

            <p className="project-card-description">
                {project.description}
            </p>

            {project.topics.length > 0 && (
                <div className="project-card-topics" aria-label="Topics">
                    {project.topics.slice(0, 4).map(topic => (
                        <span key={topic} className="project-card-topic">
                            {topic}
                        </span>
                    ))}
                </div>
            )}

            <footer className="project-card-footer">
                <div className="project-card-stats">
                    {project.stars > 0 && (
                        <span className="project-card-stat" title="Stars">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M12 .587l3.668 7.568 8.332 1.151-6.064 5.828 1.48 8.279-7.416-3.967-7.417 3.967 1.481-8.279-6.064-5.828 8.332-1.151z" />
                            </svg>
                            <span className="visually-hidden">Stars:</span>
                            {project.stars}
                        </span>
                    )}

                    {project.forks > 0 && (
                        <span className="project-card-stat" title="Forks">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                                <path d="M6 3a3 3 0 113 3 3.02 3.02 0 00-2 2.82v2.36a3.02 3.02 0 002 2.82 3 3 0 11-3 3v-8a3.02 3.02 0 00-2-2.82A3 3 0 116 3zm12 0a3 3 0 11-3 3 3.02 3.02 0 002 2.82V12a3 3 0 01-3 3H9" />
                            </svg>
                            <span className="visually-hidden">Forks:</span>
                            {project.forks}
                        </span>
                    )}
                </div>

                <span className="project-card-updated">
                    Updated {formatDate(project.updatedAt)}
                </span>
            </footer>
        </article>
    );
}
