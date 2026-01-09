import Header from '../components/Header';
import Footer from '../components/Footer';
import Skills from './components/Skills';
import WorkHistory from './components/WorkHistory';

export default function ResumePage() {
    return (
        <div className="min-h-screen flex flex-col">
            <Header />
            <main className="flex-grow pt-24 pb-16">
                <div className="container mx-auto px-6">
                    <div className="max-w-4xl mx-auto">
                        {/* Page Header */}
                        <div className="mb-12 fade-in-up">
                            <h1 className="text-5xl md:text-6xl font-bold mb-6">
                                My Resume / CV
                            </h1>
                            <p className="text-lg text-white/80 max-w-2xl mb-8">
                                I&apos;m a highly skilled full-stack engineer with more than 8 years of
                                experience in building web applications. On this page, you can learn
                                more about my knowledge stack and my previous work experience.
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

                        {/* Skills Section */}
                        <Skills />

                        {/* Work History Section */}
                        <WorkHistory />
                    </div>
                </div>
            </main>
            <Footer />
        </div>
    );
}
