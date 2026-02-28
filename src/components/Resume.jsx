import { motion } from 'framer-motion';
import { FiDownload, FiFileText } from 'react-icons/fi';

const Resume = () => {
    return (
        <section id="resume" className="relative py-24 sm:py-32">
            <div className="max-w-4xl mx-auto px-6">
                {/* Section header */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="font-mono text-sm text-electric/60 mb-2 tracking-wider">
                        {'// Resume'}
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
                        <span className="text-gradient">My Resume</span>
                    </h2>
                </motion.div>

                {/* Resume card */}
                <motion.div
                    className="relative max-w-lg mx-auto"
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    {/* Animated border glow */}
                    <div className="absolute -inset-0.5 rounded-2xl opacity-50 blur-sm animate-border-glow"
                        style={{
                            background: 'linear-gradient(135deg, #00d4ff, #ff6b35, #00d4ff)',
                            backgroundSize: '200% 200%',
                            animation: 'energy-flow 4s ease-in-out infinite',
                        }}
                    />

                    <div className="relative glassmorphism rounded-2xl p-8 sm:p-10 text-center">
                        {/* Icon */}
                        <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-electric/20 to-energy/10 flex items-center justify-center">
                            <FiFileText className="text-electric text-3xl" />
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2">
                            Anukrit Pundir
                        </h3>
                        <p className="text-white/50 text-sm mb-2">
                            Full Stack MERN Developer | AI Builder
                        </p>
                        <p className="text-white/30 text-xs font-mono mb-8">
                            BTech CSE — LNMIIT (Aug 2023 — May 2027)
                        </p>

                        {/* Skills summary tags */}
                        <div className="flex flex-wrap justify-center gap-2 mb-8">
                            {['C++', 'JavaScript', 'TypeScript', 'Python', 'React', 'Node.js', 'Express', 'MongoDB', 'MySQL', 'GCP'].map(
                                (skill) => (
                                    <span
                                        key={skill}
                                        className="px-3 py-1 text-xs font-mono rounded-full bg-electric/5 text-electric/50 border border-electric/10"
                                    >
                                        {skill}
                                    </span>
                                )
                            )}
                        </div>

                        {/* Download button */}
                        <a
                            href="https://drive.google.com/file/d/1q3qXwwBI_KMFZSAKmrfXX1b9nMvZ7NZ4/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-3 px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 relative overflow-hidden"
                            data-cursor-hover
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-electric to-blue-500 opacity-100 group-hover:opacity-90 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-r from-electric to-blue-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                            <FiDownload className="relative text-dark" />
                            <span className="relative text-dark font-bold">
                                Download Resume
                            </span>
                        </a>

                        <p className="text-white/20 text-xs mt-4 font-mono">
                            PDF • Updated 2025
                        </p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default Resume;
