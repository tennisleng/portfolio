import { GitHubUser, GitHubRepository, Project, LANGUAGE_COLORS } from '../types/github';

const GITHUB_API_BASE = 'https://api.github.com';
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

interface CacheEntry<T> {
    data: T;
    timestamp: number;
}

// Simple cache implementation
const cache: Map<string, CacheEntry<unknown>> = new Map();

function getFromCache<T>(key: string): T | null {
    const entry = cache.get(key);
    if (!entry) return null;

    if (Date.now() - entry.timestamp > CACHE_DURATION) {
        cache.delete(key);
        return null;
    }

    return entry.data as T;
}

function setCache<T>(key: string, data: T): void {
    cache.set(key, { data, timestamp: Date.now() });
}

// Fetch with error handling and retry
async function fetchWithRetry<T>(url: string, retries = 3): Promise<T> {
    let lastError: Error | null = null;

    for (let i = 0; i < retries; i++) {
        try {
            const response = await fetch(url, {
                headers: {
                    'Accept': 'application/vnd.github.v3+json',
                },
            });

            if (!response.ok) {
                throw new Error(`GitHub API error: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            lastError = error as Error;
            if (i < retries - 1) {
                await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)));
            }
        }
    }

    throw lastError;
}

// Fetch GitHub user profile
export async function fetchGitHubUser(username: string): Promise<GitHubUser> {
    const cacheKey = `user:${username}`;
    const cached = getFromCache<GitHubUser>(cacheKey);
    if (cached) return cached;

    const data = await fetchWithRetry<GitHubUser>(
        `${GITHUB_API_BASE}/users/${username}`
    );

    setCache(cacheKey, data);
    return data;
}

// Fetch GitHub repositories
export async function fetchGitHubRepos(
    username: string,
    options: { includeForks?: boolean; limit?: number } = {}
): Promise<GitHubRepository[]> {
    const { includeForks = false, limit = 30 } = options;

    const cacheKey = `repos:${username}:${includeForks}:${limit}`;
    const cached = getFromCache<GitHubRepository[]>(cacheKey);
    if (cached) return cached;

    const data = await fetchWithRetry<GitHubRepository[]>(
        `${GITHUB_API_BASE}/users/${username}/repos?sort=updated&per_page=${limit}`
    );

    const filtered = includeForks ? data : data.filter(repo => !repo.fork);
    setCache(cacheKey, filtered);
    return filtered;
}

// Transform repository to project format
export function transformRepoToProject(repo: GitHubRepository): Project {
    return {
        id: repo.id,
        name: repo.name,
        displayName: formatRepoName(repo.name),
        description: repo.description || 'No description available',
        url: repo.html_url,
        homepage: repo.homepage,
        language: repo.language,
        languageColor: repo.language ? LANGUAGE_COLORS[repo.language] || '#8b949e' : '#8b949e',
        stars: repo.stargazers_count,
        forks: repo.forks_count,
        topics: repo.topics || [],
        updatedAt: new Date(repo.updated_at),
        isFork: repo.fork,
        license: repo.license?.spdx_id || null,
    };
}

// Format repository name for display
function formatRepoName(name: string): string {
    return name
        .replace(/-/g, ' ')
        .replace(/_/g, ' ')
        .split(' ')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
}

// Format date for display
export function formatDate(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
}

// Get language statistics from repositories
export function getLanguageStats(repos: GitHubRepository[]): Map<string, number> {
    const stats = new Map<string, number>();

    repos.forEach(repo => {
        if (repo.language) {
            stats.set(repo.language, (stats.get(repo.language) || 0) + 1);
        }
    });

    return new Map([...stats.entries()].sort((a, b) => b[1] - a[1]));
}
