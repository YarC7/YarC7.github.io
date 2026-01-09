'use client';

import { useState } from 'react';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';

interface Project {
    id: number;
    name: string;
    description: string;
    html_url: string;
    homepage?: string;
    topics: string[];
    language: string;
    stargazers_count: number;
    forks_count: number;
}

export default function ProjectGrid() {
    // Featured projects - bạn có thể hardcode hoặc fetch từ GitHub API
    const [projects] = useState<Project[]>([
        {
            id: 1,
            name: 'Portfolio Website',
            description: 'My personal portfolio website built with Next.js 14, TypeScript, and Tailwind CSS. Features dark mode, responsive design, and smooth animations.',
            html_url: 'https://github.com/YarC7/portfolio',
            homepage: 'https://your-portfolio.vercel.app',
            topics: ['nextjs', 'typescript', 'tailwindcss', 'portfolio'],
            language: 'TypeScript',
            stargazers_count: 12,
            forks_count: 3,
        },
        {
            id: 2,
            name: 'E-Commerce Platform',
            description: 'Full-stack e-commerce platform with Next.js, NestJS backend, PostgreSQL, and Stripe integration. Features include product management, cart, and payment processing.',
            html_url: 'https://github.com/YarC7/ecommerce',
            homepage: 'https://ecommerce-demo.vercel.app',
            topics: ['nextjs', 'nestjs', 'postgresql', 'stripe', 'ecommerce'],
            language: 'TypeScript',
            stargazers_count: 25,
            forks_count: 8,
        },
        {
            id: 3,
            name: 'Mobile Tracking App',
            description: 'React Native mobile app for tracking activities and rewards system using device sensors. Published on App Store.',
            html_url: 'https://github.com/YarC7/mobile-tracker',
            topics: ['react-native', 'expo', 'mobile', 'ios'],
            language: 'JavaScript',
            stargazers_count: 18,
            forks_count: 5,
        },
        {
            id: 4,
            name: 'Timesheet Management System',
            description: 'Internal timesheet system with RBAC, authentication, and RESTful APIs. Built with Next.js fullstack approach.',
            html_url: 'https://github.com/YarC7/timesheet-system',
            topics: ['nextjs', 'authentication', 'rbac', 'tailwindcss'],
            language: 'TypeScript',
            stargazers_count: 15,
            forks_count: 4,
        },
        {
            id: 5,
            name: 'Shopify Hydrogen Store',
            description: 'Headless eCommerce frontend using Hydrogen integrated with Shopify Storefront API via GraphQL.',
            html_url: 'https://github.com/YarC7/hydrogen-store',
            homepage: 'https://hydrogen-store-demo.vercel.app',
            topics: ['shopify', 'hydrogen', 'graphql', 'ecommerce'],
            language: 'TypeScript',
            stargazers_count: 20,
            forks_count: 6,
        },
        {
            id: 6,
            name: 'Spring Boot API',
            description: 'RESTful API built with Java Spring Boot. Optimized SQL queries and implemented comprehensive testing.',
            html_url: 'https://github.com/YarC7/spring-api',
            topics: ['java', 'spring-boot', 'rest-api', 'postgresql'],
            language: 'Java',
            stargazers_count: 10,
            forks_count: 2,
        },
    ]);

    const getLanguageColor = (language: string) => {
        const colors: Record<string, string> = {
            TypeScript: 'bg-blue-500',
            JavaScript: 'bg-yellow-500',
            Java: 'bg-red-600',
            Python: 'bg-blue-600',
            Go: 'bg-cyan-500',
        };
        return colors[language] || 'bg-gray-500';
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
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
                                {project.description}
                            </p>
                        </div>
                    </div>

                    {/* Topics/Tags */}
                    <div className="flex flex-wrap gap-2 mb-4">
                        {project.topics.slice(0, 3).map((topic) => (
                            <span
                                key={topic}
                                className="text-xs px-2 py-1 rounded-md bg-accent/10 text-accent border border-accent/20"
                            >
                                {topic}
                            </span>
                        ))}
                        {project.topics.length > 3 && (
                            <span className="text-xs px-2 py-1 text-foreground/50">
                                +{project.topics.length - 3}
                            </span>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="flex items-center justify-between pt-4 border-t border-foreground/10">
                        <div className="flex items-center gap-4 text-sm text-foreground/60">
                            {/* Language */}
                            <div className="flex items-center gap-1">
                                <span className={`w-3 h-3 rounded-full ${getLanguageColor(project.language)}`}></span>
                                <span>{project.language}</span>
                            </div>
                            {/* Stars */}
                            <div className="flex items-center gap-1">
                                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                                <span>{project.stargazers_count}</span>
                            </div>
                        </div>

                        {/* Links */}
                        <div className="flex items-center gap-2">
                            <a
                                href={project.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-foreground/60 hover:text-accent transition-colors"
                                aria-label="View on GitHub"
                            >
                                <FaGithub className="w-5 h-5" />
                            </a>
                            {project.homepage && (
                                <a
                                    href={project.homepage}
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
            ))}
        </div>
    );
}
