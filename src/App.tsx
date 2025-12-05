import './index.css';
import { useGitHubData } from './hooks/useGitHubData';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { ProjectGrid } from './components/ProjectGrid';
import { SkillsSection } from './components/SkillsSection';
import { Footer } from './components/Footer';

const GITHUB_USERNAME = 'tennisleng';

function App() {
  const { user, projects, loading, error } = useGitHubData(GITHUB_USERNAME);

  if (error) {
    return (
      <div className="error-container">
        <div className="container">
          <h1>Unable to load portfolio</h1>
          <p>{error}</p>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View GitHub Profile
          </a>
        </div>
      </div>
    );
  }

  return (
    <>
      <Navigation username={GITHUB_USERNAME} />

      <main id="main-content">
        <Hero
          user={user}
          projectCount={projects.length}
          loading={loading}
        />

        <ProjectGrid projects={projects} loading={loading} />

        {!loading && projects.length > 0 && (
          <SkillsSection projects={projects} />
        )}
      </main>

      <Footer username={GITHUB_USERNAME} />
    </>
  );
}

export default App;
