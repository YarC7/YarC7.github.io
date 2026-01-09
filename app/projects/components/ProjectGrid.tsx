'use client';

import { useState, useEffect } from 'react';
import { FaGithub, FaExternalLinkAlt, FaStar, FaCodeBranch } from 'react-icons/fa';

interface Repository {
    id: string;
    name: string;
    description: string | null;
    url: string;
    homepageUrl: string | null;
    repositoryTopics: {
        nodes: Array<{ topic: { name: string } }>;
    };
    primaryLanguage: {
        name: string;
        color: string;
    } | null;
    stargazerCount: number;
    forkCount: number;
}


export default function ProjectGrid() {
    const [projects, setProjects] = useState<Repository[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchPinnedRepos();
    }, []);

    const fetchPinnedRepos = async () => {
        try {
            const GITHUB_USERNAME = 'YarC7';

            // Use REST API instead of GraphQL - it works without authentication for public repos
            const response = await fetch(
                `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=100`,
                {
                    headers: {
                        'Accept': 'application/vnd.github.v3+json',
                    },
                }
            );

            if (!response.ok) {
                throw new Error(`GitHub API error: ${response.status}`);
            }

            const repos = await response.json();

            // Get the top 6 repositories (sorted by stars, excluding forks)
            const sortedRepos = repos
                .filter((repo: any) => !repo.fork)
                .sort((a: any, b: any) => b.stargazers_count - a.stargazers_count)
                .slice(0, 6);

            // Fetch topics for each repo
            const reposWithTopics = await Promise.all(
                sortedRepos.map(async (repo: any) => {
                    try {
                        const topicsResponse = await fetch(repo.url, {
                            headers: {
                                'Accept': 'application/vnd.github.mercy-preview+json',
                            },
                        });
                        const repoDetails = await topicsResponse.json();

                        return {
                            id: repo.id.toString(),
                            name: repo.name,
                            description: repo.description,
                            url: repo.html_url,
                            homepageUrl: repo.homepage,
                            repositoryTopics: {
                                nodes: (repoDetails.topics || []).map((topic: string) => ({
                                    topic: { name: topic }
                                }))
                            },
                            primaryLanguage: repo.language ? {
                                name: repo.language,
                                color: getLanguageColor(repo.language)
                            } : null,
                            stargazerCount: repo.stargazers_count,
                            forkCount: repo.forks_count,
                        };
                    } catch (err) {
                        return {
                            id: repo.id.toString(),
                            name: repo.name,
                            description: repo.description,
                            url: repo.html_url,
                            homepageUrl: repo.homepage,
                            repositoryTopics: { nodes: [] },
                            primaryLanguage: repo.language ? {
                                name: repo.language,
                                color: getLanguageColor(repo.language)
                            } : null,
                            stargazerCount: repo.stargazers_count,
                            forkCount: repo.forks_count,
                        };
                    }
                })
            );

            if (reposWithTopics.length > 0) {
                setProjects(reposWithTopics);
            } else {
                setError('No repositories found');
            }
        } catch (err) {
            console.error('Error fetching repos:', err);
            setError(err instanceof Error ? err.message : 'Failed to load projects');
        } finally {
            setLoading(false);
        }
    };

    // Helper function to get language colors
    const getLanguageColor = (language: string): string => {
        const colors: Record<string, string> = {
            'JavaScript': '#f1e05a',
            'TypeScript': '#3178c6',
            'Python': '#3572A5',
            'Java': '#b07219',
            'C++': '#f34b7d',
            'C': '#555555',
            'C#': '#178600',
            'PHP': '#4F5D95',
            'Ruby': '#701516',
            'Go': '#00ADD8',
            'Rust': '#dea584',
            'Swift': '#ffac45',
            'Kotlin': '#A97BFF',
            'HTML': '#e34c26',
            'CSS': '#563d7c',
            'Vue': '#41b883',
            'React': '#61dafb',
        };
        return colors[language] || '#858585';
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-accent mx-auto mb-4"></div>
                    <p className="text-foreground/70">Loading projects from GitHub...</p>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center max-w-md">
                    <p className="text-red-500 mb-4">{error}</p>
                    <button
                        onClick={fetchPinnedRepos}
                        className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    if (projects.length === 0) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <div className="text-center">
                    <p className="text-foreground/70 mb-2">No pinned repositories found</p>
                    <p className="text-sm text-foreground/50">
                        Pin some repositories on your GitHub profile to display them here
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => {
                const topics = project.repositoryTopics.nodes.map(node => node.topic.name);

                return (
                    <div
                        key={project.id}
                        className="group relative bg-foreground/5 dark:bg-white/5 border border-foreground/10 
                       rounded-xl p-6 transition-all duration-300 hover:border-accent/50 
                       hover:shadow-lg hover:shadow-accent/10 fade-in-up"
                        style={{ animationDelay: `${index * 0.1}s` }}
                    >
                        {/* Project Header */}
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <h3 className="text-xl font-bold text-foreground mb-2 group-hover:text-accent transition-colors">
                                    {project.name}
                                </h3>
                                <p className="text-sm text-foreground/70 line-clamp-3 mb-4">
                                    {project.description || 'No description available'}
                                </p>
                            </div>
                        </div>

                        {/* Topics/Tags */}
                        {topics.length > 0 && (
                            <div className="flex flex-wrap gap-2 mb-4">
                                {topics.slice(0, 3).map((topic) => (
                                    <span
                                        key={topic}
                                        className="text-xs px-2 py-1 rounded-md bg-accent/10 text-accent border border-accent/20"
                                    >
                                        {topic}
                                    </span>
                                ))}
                                {topics.length > 3 && (
                                    <span className="text-xs px-2 py-1 text-foreground/50">
                                        +{topics.length - 3}
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Footer */}
                        <div className="flex items-center justify-between pt-4 border-t border-foreground/10">
                            <div className="flex items-center gap-4 text-sm text-foreground/60">
                                {/* Language */}
                                {project.primaryLanguage && (
                                    <div className="flex items-center gap-1">
                                        <span
                                            className="w-3 h-3 rounded-full"
                                            style={{ backgroundColor: project.primaryLanguage.color }}
                                        ></span>
                                        <span>{project.primaryLanguage.name}</span>
                                    </div>
                                )}

                                {/* Stars */}
                                <div className="flex items-center gap-1">
                                    <FaStar className="w-3 h-3" />
                                    <span>{project.stargazerCount}</span>
                                </div>

                                {/* Forks */}
                                {project.forkCount > 0 && (
                                    <div className="flex items-center gap-1">
                                        <FaCodeBranch className="w-3 h-3" />
                                        <span>{project.forkCount}</span>
                                    </div>
                                )}
                            </div>

                            {/* Links */}
                            <div className="flex items-center gap-2">
                                <a
                                    href={project.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-foreground/60 hover:text-accent transition-colors"
                                    aria-label="View on GitHub"
                                >
                                    <FaGithub className="w-5 h-5" />
                                </a>
                                {project.homepageUrl && (
                                    <a
                                        href={project.homepageUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-foreground/60 hover:text-accent transition-colors"
                                        aria-label="Live Demo"
                                    >
                                        <FaExternalLinkAlt className="w-4 h-4" />
                                    </a>
                                )}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
