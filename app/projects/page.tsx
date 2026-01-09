import Header from '../components/Header';
import Footer from '../components/Footer';
import ProjectGrid from './components/ProjectGrid';

export default function ProjectsPage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow pt-24 pb-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-6xl mx-auto">
                        {/* Page Header */}
                        <div className="mb-12 fade-in-up">
                            <h1 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
                                My Projects
                            </h1>
                            <p className="text-lg text-foreground/80 max-w-2xl mb-8">
                                Here are some of my featured projects. You can explore my open-source work
                                and personal projects that I&apos;ve built using various technologies.
                            </p>

                            {/* Wave Separator */}
                            <div className="mb-8">
                                <svg className="wave-separator" width="80" height="20" viewBox="0 0 80 20" fill="none">
                                    <path
                                        d="M0 10 Q 10 0, 20 10 T 40 10 T 60 10 T 80 10"
                                        stroke="currentColor"
                                        strokeWidth="3"
                                        fill="none"
                                        className="text-accent"
                                    />
                                </svg>
                            </div>
                        </div>

                        {/* Projects Grid */}
                        <ProjectGrid />
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
