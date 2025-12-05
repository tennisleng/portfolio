// GitHub API Types

export interface GitHubUser {
  login: string;
  id: number;
  avatar_url: string;
  html_url: string;
  name: string | null;
  company: string | null;
  blog: string;
  location: string | null;
  email: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
  updated_at: string;
}

export interface GitHubRepository {
  id: number;
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  created_at: string;
  updated_at: string;
  pushed_at: string;
  homepage: string | null;
  stargazers_count: number;
  watchers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
  visibility: string;
  default_branch: string;
  license: {
    key: string;
    name: string;
    spdx_id: string;
  } | null;
}

export interface LanguageColors {
  [key: string]: string;
}

// Pre-defined GitHub language colors
export const LANGUAGE_COLORS: LanguageColors = {
  Python: '#3572A5',
  TypeScript: '#3178c6',
  JavaScript: '#f1e05a',
  'C++': '#f34b7d',
  C: '#555555',
  Java: '#b07219',
  VHDL: '#adb2cb',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Go: '#00ADD8',
  Rust: '#dea584',
  Ruby: '#701516',
  Shell: '#89e051',
  Makefile: '#427819',
};

// Processed project type for display
export interface Project {
  id: number;
  name: string;
  displayName: string;
  description: string;
  url: string;
  homepage: string | null;
  language: string | null;
  languageColor: string;
  stars: number;
  forks: number;
  topics: string[];
  updatedAt: Date;
  isFork: boolean;
  license: string | null;
}
