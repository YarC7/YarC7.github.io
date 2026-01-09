import {
    SiNextdotjs,
    SiReact,
    SiTypescript,
    SiJavascript,
    SiTailwindcss,
    SiRedux,
    SiShopify,
    SiRemix,
    SiNodedotjs,
    SiAstro,
    SiPrisma,
    SiMongodb,
    SiRedis,
    SiPostgresql,
    SiGit,
    SiGithub,
    SiDocker,
    SiVercel,
    SiFirebase,
    SiGraphql,
    SiWebpack,
    SiVite,
    SiExpress,
    SiNestjs,
    SiPython,
    SiSanity,
    SiFigma,
    SiFlutter,
    SiGitlab,
    SiGo
} from 'react-icons/si';
import { FaRobot, FaAws, FaJava } from 'react-icons/fa';
import { IconType } from 'react-icons';

interface Skill {
    name: string;
    icon: IconType;
    color: string;
}

export default function Skills() {
    const skills: Skill[] = [
        { name: 'Next.js', icon: SiNextdotjs, color: 'bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500' },
        { name: 'React', icon: SiReact, color: 'bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-500' },
        { name: 'TypeScript', icon: SiTypescript, color: 'bg-blue-50 dark:bg-blue-600 hover:bg-blue-100 dark:hover:bg-blue-500' },
        { name: 'JavaScript', icon: SiJavascript, color: 'bg-yellow-100 dark:bg-yellow-600 hover:bg-yellow-200 dark:hover:bg-yellow-500' },
        { name: 'Tailwind', icon: SiTailwindcss, color: 'bg-cyan-100 dark:bg-cyan-600 hover:bg-cyan-200 dark:hover:bg-cyan-500' },
        { name: 'Redux', icon: SiRedux, color: 'bg-purple-100 dark:bg-purple-600 hover:bg-purple-200 dark:hover:bg-purple-500' },
        { name: 'Shopify', icon: SiShopify, color: 'bg-green-100 dark:bg-green-600 hover:bg-green-200 dark:hover:bg-green-500' },
        { name: 'Remix', icon: SiRemix, color: 'bg-blue-50 dark:bg-blue-600 hover:bg-blue-100 dark:hover:bg-blue-500' },
        { name: 'React Native', icon: SiReact, color: 'bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-500' },
        { name: 'Node.js', icon: SiNodedotjs, color: 'bg-green-100 dark:bg-green-600 hover:bg-green-200 dark:hover:bg-green-500' },
        { name: 'Prisma', icon: SiPrisma, color: 'bg-teal-100 dark:bg-teal-600 hover:bg-teal-200 dark:hover:bg-teal-500' },
        { name: 'MongoDB', icon: SiMongodb, color: 'bg-green-100 dark:bg-green-600 hover:bg-green-200 dark:hover:bg-green-500' },
        { name: 'Redis', icon: SiRedis, color: 'bg-red-100 dark:bg-red-600 hover:bg-red-200 dark:hover:bg-red-500' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: 'bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-500' },
        { name: 'Git', icon: SiGit, color: 'bg-orange-100 dark:bg-orange-600 hover:bg-orange-200 dark:hover:bg-orange-500' },
        { name: 'GitHub', icon: SiGithub, color: 'bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500' },
        { name: 'Docker', icon: SiDocker, color: 'bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-500' },
        { name: 'AWS', icon: FaAws, color: 'bg-orange-100 dark:bg-orange-600 hover:bg-orange-200 dark:hover:bg-orange-500' },
        { name: 'Vercel', icon: SiVercel, color: 'bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500' },
        { name: 'Firebase', icon: SiFirebase, color: 'bg-yellow-100 dark:bg-yellow-600 hover:bg-yellow-200 dark:hover:bg-yellow-500' },
        { name: 'GraphQL', icon: SiGraphql, color: 'bg-pink-100 dark:bg-pink-600 hover:bg-pink-200 dark:hover:bg-pink-500' },
        { name: 'Webpack', icon: SiWebpack, color: 'bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-500' },
        { name: 'Vite', icon: SiVite, color: 'bg-purple-100 dark:bg-purple-600 hover:bg-purple-200 dark:hover:bg-purple-500' },
        { name: 'Express', icon: SiExpress, color: 'bg-gray-200 dark:bg-gray-600 hover:bg-gray-300 dark:hover:bg-gray-500' },
        { name: 'Nest.js', icon: SiNestjs, color: 'bg-red-100 dark:bg-red-600 hover:bg-red-200 dark:hover:bg-red-500' },
        { name: 'Python', icon: SiPython, color: 'bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-500' },
        { name: 'Java', icon: FaJava, color: 'bg-red-100 dark:bg-red-600 hover:bg-red-200 dark:hover:bg-red-500' },
        { name: 'Flutter', icon: SiFlutter, color: 'bg-blue-100 dark:bg-blue-600 hover:bg-blue-200 dark:hover:bg-blue-500' },
        { name: 'ChatGPT', icon: FaRobot, color: 'bg-green-100 dark:bg-green-600 hover:bg-green-200 dark:hover:bg-green-500' },
        { name: 'Figma', icon: SiFigma, color: 'bg-purple-100 dark:bg-purple-600 hover:bg-purple-200 dark:hover:bg-purple-500' },
        { name: 'GitLab', icon: SiGitlab, color: 'bg-orange-100 dark:bg-orange-600 hover:bg-orange-200 dark:hover:bg-orange-500' },
        { name: 'Golang', icon: SiGo, color: 'bg-cyan-100 dark:bg-cyan-600 hover:bg-cyan-200 dark:hover:bg-cyan-500' },
    ];

    return (
        <section className="mb-16 fade-in-up delay-100">
            <h2 className="text-3xl font-bold mb-4 text-foreground">Skills</h2>
            <p className="text-foreground/70 mb-6 max-w-2xl">
                Here are the frameworks, libraries, services and runtimes I have experience
                with. This is not a complete list I&apos;m constantly gaining new skills, and hence it
                can be a little bit outdated.
            </p>

            <div className="flex flex-wrap gap-2">
                {skills.map((skill, index) => {
                    const Icon = skill.icon;
                    return (
                        <div
                            key={skill.name}
                            className={`${skill.color} px-3 py-2 rounded-lg border border-foreground/10 
                         flex items-center gap-2 transition-all duration-300 
                         hover:scale-105 hover:border-accent/50 cursor-pointer
                         fade-in-up`}
                            style={{ animationDelay: `${index * 0.03}s` }}
                        >
                            <Icon className="w-4 h-4 text-gray-700 dark:text-white" />
                            <span className="text-sm font-medium text-gray-700 dark:text-white">{skill.name}</span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
