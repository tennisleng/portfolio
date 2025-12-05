import { useState, useEffect } from 'react';
import {
    fetchGitHubUser,
    fetchGitHubRepos,
    transformRepoToProject
} from '../services/github';
import type { GitHubUser, Project } from '../types/github';

interface UseGitHubDataResult {
    user: GitHubUser | null;
    projects: Project[];
    loading: boolean;
    error: string | null;
}

export function useGitHubData(username: string): UseGitHubDataResult {
    const [user, setUser] = useState<GitHubUser | null>(null);
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        let mounted = true;

        async function fetchData() {
            try {
                setLoading(true);
                setError(null);

                const [userData, reposData] = await Promise.all([
                    fetchGitHubUser(username),
                    fetchGitHubRepos(username, { includeForks: true, limit: 100 }),
                ]);

                if (!mounted) return;

                setUser(userData);
                setProjects(reposData.map(transformRepoToProject));
            } catch (err) {
                if (!mounted) return;
                setError(err instanceof Error ? err.message : 'Failed to fetch data');
            } finally {
                if (mounted) {
                    setLoading(false);
                }
            }
        }

        fetchData();

        return () => {
            mounted = false;
        };
    }, [username]);

    return { user, projects, loading, error };
}
