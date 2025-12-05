import type { Project } from '../types/github';
import { ProjectCard } from './ProjectCard';
import './ProjectGrid.css';

interface ProjectGridProps {
    projects: Project[];
    loading: boolean;
}

export function ProjectGrid({ projects, loading }: ProjectGridProps) {
    if (loading) {
        return (
            <section id="projects" className="section projects-section" aria-labelledby="projects-title">
                <div className="container">
                    <h2 id="projects-title" className="section-title">Featured Projects</h2>
                    <div className="projects-grid grid grid-cols-1 grid-cols-2 grid-cols-3">
                        {[1, 2, 3, 4, 5, 6].map(i => (
                            <div key={i} className="skeleton-card">
                                <div className="skeleton" style={{ height: 24, width: '70%', marginBottom: 16 }} />
                                <div className="skeleton" style={{ height: 60, marginBottom: 12 }} />
                                <div className="skeleton" style={{ height: 16, width: '50%' }} />
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // Sort by most recently updated, filter out forks
    const sortedProjects = [...projects]

        .sort((a, b) => b.updatedAt.getTime() - a.updatedAt.getTime());

    return (
        <section id="projects" className="section projects-section" aria-labelledby="projects-title">
            <div className="container">
                <header className="section-header">
                    <h2 id="projects-title" className="section-title">
                        Featured Projects
                    </h2>
                    <p className="section-subtitle">
                        A collection of projects showcasing my work across different technologies
                    </p>
                </header>

                <div className="projects-grid grid grid-cols-1 grid-cols-2 grid-cols-3" role="list">
                    {sortedProjects.map((project, index) => (
                        <div
                            key={project.id}
                            className="animate-fade-in"
                            style={{ animationDelay: `${index * 0.1}s` }}
                            role="listitem"
                        >
                            <ProjectCard project={project} />
                        </div>
                    ))}
                </div>

                {sortedProjects.length === 0 && (
                    <p className="projects-empty">No projects found.</p>
                )}
            </div>
        </section>
    );
}
