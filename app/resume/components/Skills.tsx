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
        { name: 'Next.js', icon: SiNextdotjs, color: 'bg-white/10 hover:bg-white/20' },
        { name: 'React', icon: SiReact, color: 'bg-blue-500/10 hover:bg-blue-500/20' },
        { name: 'TypeScript', icon: SiTypescript, color: 'bg-blue-400/10 hover:bg-blue-400/20' },
        { name: 'JavaScript', icon: SiJavascript, color: 'bg-yellow-400/10 hover:bg-yellow-400/20' },
        { name: 'Tailwind', icon: SiTailwindcss, color: 'bg-cyan-400/10 hover:bg-cyan-400/20' },
        { name: 'Redux', icon: SiRedux, color: 'bg-purple-500/10 hover:bg-purple-500/20' },
        { name: 'Shopify', icon: SiShopify, color: 'bg-green-500/10 hover:bg-green-500/20' },
        { name: 'Remix', icon: SiRemix, color: 'bg-blue-300/10 hover:bg-blue-300/20' },
        { name: 'React Native', icon: SiReact, color: 'bg-blue-500/10 hover:bg-blue-500/20' },
        { name: 'Node.js', icon: SiNodedotjs, color: 'bg-green-600/10 hover:bg-green-600/20' },
        { name: 'Prisma', icon: SiPrisma, color: 'bg-teal-400/10 hover:bg-teal-400/20' },
        { name: 'MongoDB', icon: SiMongodb, color: 'bg-green-500/10 hover:bg-green-500/20' },
        { name: 'Redis', icon: SiRedis, color: 'bg-red-500/10 hover:bg-red-500/20' },
        { name: 'PostgreSQL', icon: SiPostgresql, color: 'bg-blue-600/10 hover:bg-blue-600/20' },
        { name: 'Git', icon: SiGit, color: 'bg-orange-600/10 hover:bg-orange-600/20' },
        { name: 'GitHub', icon: SiGithub, color: 'bg-gray-500/10 hover:bg-gray-500/20' },
        { name: 'Docker', icon: SiDocker, color: 'bg-blue-500/10 hover:bg-blue-500/20' },
        { name: 'AWS', icon: FaAws, color: 'bg-orange-400/10 hover:bg-orange-400/20' },
        { name: 'Vercel', icon: SiVercel, color: 'bg-white/10 hover:bg-white/20' },
        { name: 'Firebase', icon: SiFirebase, color: 'bg-yellow-500/10 hover:bg-yellow-500/20' },
        { name: 'GraphQL', icon: SiGraphql, color: 'bg-pink-500/10 hover:bg-pink-500/20' },
        { name: 'Webpack', icon: SiWebpack, color: 'bg-blue-400/10 hover:bg-blue-400/20' },
        { name: 'Vite', icon: SiVite, color: 'bg-purple-400/10 hover:bg-purple-400/20' },
        { name: 'Express', icon: SiExpress, color: 'bg-gray-400/10 hover:bg-gray-400/20' },
        { name: 'Nest.js', icon: SiNestjs, color: 'bg-red-500/10 hover:bg-red-500/20' },
        { name: 'Python', icon: SiPython, color: 'bg-blue-500/10 hover:bg-blue-500/20' },
        { name: 'Java', icon: FaJava, color: 'bg-red-600/10 hover:bg-red-600/20' },
        { name: 'Flutter', icon: SiFlutter, color: 'bg-blue-400/10 hover:bg-blue-400/20' },
        { name: 'ChatGPT', icon: FaRobot, color: 'bg-green-400/10 hover:bg-green-400/20' },
        { name: 'Figma', icon: SiFigma, color: 'bg-purple-400/10 hover:bg-purple-400/20' },
        { name: 'GitLab', icon: SiGitlab, color: 'bg-orange-500/10 hover:bg-orange-500/20' },
        { name: 'Golang', icon: SiGo, color: 'bg-cyan-500/10 hover:bg-cyan-500/20' },
    ];

    return (
        <section className="mb-16 fade-in-up delay-100">
            <h2 className="text-3xl font-bold mb-4">Skills</h2>
            <p className="text-white/70 mb-6 max-w-2xl">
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
                            className={`${skill.color} px-3 py-2 rounded-lg border border-white/10 
                         flex items-center gap-2 transition-all duration-300 
                         hover:scale-105 hover:border-accent/50 cursor-pointer
                         fade-in-up`}
                            style={{ animationDelay: `${index * 0.03}s` }}
                        >
                            <Icon className="w-4 h-4 text-white/90" />
                            <span className="text-sm font-medium text-white/90">{skill.name}</span>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
