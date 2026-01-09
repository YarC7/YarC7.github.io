interface WorkExperience {
    title: string;
    company: string;
    location: string;
    type: string;
    period: string;
    responsibilities: string[];
    icon: string;
}

export default function WorkHistory() {
    const experiences: WorkExperience[] = [
        {
            title: "Fullstack Developer",
            company: 'Hiptech Solution ',
            location: 'Ho Chi Minh City, Vietnam',
            type: 'Full-Time',
            period: 'Jul 2025 - Present',
            icon: '💼',
            responsibilities: [
                "Contributed to a secure multi-tenant backend in NestJS, implementing advanced auth flows with JWT + RBAC, API hardening, and request rate limiting.",
                "Develop Mobile App using Expo and React Native for tracking and rewards base on sensor . Configure and Publish app on App Store. ",
                "Co-developed an internal Timesheet system using Next.js (Fullstack) with full responsibility over authentication, role-based access control(RBAC), RESTful APIs, and responsive UI(Tailwind CSS, ShadcnUI). ",
                "Took ownership of DevOps pipeline, including GitLab CI/CD, Docker configuration, and VPS deployment. ",
                "Built a headless eCommerce frontend using Hydrogen integrated with Shopify Storefront API via GraphQL, focusing on speed and user experience."
            ]
        },
        {
            title: 'Frontend Developer',
            company: 'Ranus.vn',
            location: 'Ho Chi Minh City, Vietnam',
            type: 'Intern',
            period: 'Dec 2024 - June 2025',
            icon: '💼',
            responsibilities: [
                'Developed responsive React components with Tailwind and Next UI across various projects. Improved frontend load times by 20% through asset optimization and lazy loading.',
                "Participated in sprint planning, daily stand-ups, and code reviews in Agile environment. Collaborated with designers and backend engineers to launch full-stack features. ",
            ]
        },
        {
            title: 'Backend Developer',
            company: 'Urban VietNam',
            location: 'Ho Chi Minh City, Vietnam',
            type: 'Intern',
            period: 'Jan 2024 - June 2024',
            icon: '💼',
            responsibilities: [
                "Built RESTful APIs using Java Spring Boot and optimized SQL queries for performance. Increased database performance by 35% via indexing and query optimization. ",
                'Contributed to test coverage with unit and integration tests.',
            ]
        }
    ];

    return (
        <section className="mb-16 fade-in-up delay-200">
            <h2 className="text-3xl font-bold mb-4 text-foreground">Work History</h2>
            <p className="text-foreground/70 mb-8 max-w-2xl">
                Below you will find a summary of my past employment experience.
                Additionally, if you require, you can{' '}
                <a href="https://drive.google.com/file/d/1EvmTsjSR6HwLWFRHFM9HsjRMinxXvFKi/view?usp=sharing" className="text-accent hover:text-accent-hover underline transition-colors">
                    download my resume 📄
                </a>
            </p>

            <div className="space-y-8">
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        className="relative pl-8 border-l-2 border-foreground/10 hover:border-accent/50 
                       transition-all duration-300 fade-in-up"
                        style={{ animationDelay: `${index * 0.1 + 0.3}s` }}
                    >
                        {/* Timeline dot */}
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-accent 
                            border-4 border-background group-hover:scale-110 transition-transform">
                        </div>

                        {/* Content */}
                        <div className="pb-8">
                            {/* Header */}
                            <div className="mb-3">
                                <div className="flex items-start gap-3 mb-2">
                                    <span className="text-2xl">{exp.icon}</span>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-bold text-foreground mb-1">
                                            {exp.title}
                                        </h3>
                                        <div className="flex flex-wrap items-center gap-2 text-sm text-foreground/60">
                                            <span className="font-medium text-accent">{exp.company}</span>
                                            <span>•</span>
                                            <span>{exp.location}</span>
                                            <span>•</span>
                                            <span>{exp.type}</span>
                                        </div>
                                        <div className="text-sm text-foreground/50 mt-1">
                                            {exp.period}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Responsibilities */}
                            <ul className="space-y-2 text-foreground/70">
                                {exp.responsibilities.map((resp, idx) => (
                                    <li key={idx} className="flex gap-3">
                                        <span className="text-accent mt-1.5">•</span>
                                        <span className="flex-1">{resp}</span>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
