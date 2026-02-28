import { useState, useEffect, Suspense, lazy } from 'react';
import { motion } from 'framer-motion';

const EnergyOrb = lazy(() => import('./EnergyOrb'));

const typingTexts = [
    'I build full-stack web applications.',
    'I design GenAI-powered platforms.',
    'I craft scalable, production-grade systems.',
];

const Hero = () => {
    const [textIndex, setTextIndex] = useState(0);
    const [charIndex, setCharIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);
    const [currentText, setCurrentText] = useState('');

    useEffect(() => {
        const fullText = typingTexts[textIndex];

        const timeout = setTimeout(
            () => {
                if (!isDeleting) {
                    setCurrentText(fullText.substring(0, charIndex + 1));
                    setCharIndex((prev) => prev + 1);

                    if (charIndex + 1 === fullText.length) {
                        setTimeout(() => setIsDeleting(true), 1500);
                    }
                } else {
                    setCurrentText(fullText.substring(0, charIndex - 1));
                    setCharIndex((prev) => prev - 1);

                    if (charIndex <= 1) {
                        setIsDeleting(false);
                        setTextIndex((prev) => (prev + 1) % typingTexts.length);
                    }
                }
            },
            isDeleting ? 30 : 60
        );

        return () => clearTimeout(timeout);
    }, [charIndex, isDeleting, textIndex]);

    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Aura glow behind content */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-20 blur-[100px] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, #00d4ff 0%, transparent 60%)',
                }}
            />
            <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full opacity-10 blur-[80px] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, #ff6b35 0%, transparent 60%)',
                }}
            />

            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Text Content */}
                <motion.div
                    className="text-center lg:text-left"
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 1.8 }}
                >
                    {/* Code-style tag */}
                    <motion.p
                        className="font-mono text-sm text-electric/60 mb-4 tracking-wider"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2 }}
                    >
                        {'// Hello, World'}
                    </motion.p>

                    {/* Name with aura */}
                    <motion.h1
                        className="text-5xl sm:text-6xl lg:text-7xl font-black mb-2 leading-tight"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.1, duration: 0.6 }}
                    >
                        <span className="text-gradient glow-text">Anukrit</span>
                        <br />
                        <span className="text-white">Pundir</span>
                    </motion.h1>

                    {/* Subtitle */}
                    <motion.p
                        className="text-lg sm:text-xl text-white/50 font-medium mb-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.3 }}
                    >
                        Full Stack MERN Developer{' '}
                        <span className="text-energy">|</span> AI Builder
                    </motion.p>

                    {/* Typing animation */}
                    <motion.div
                        className="font-mono text-sm sm:text-base text-electric/80 mb-8 h-6"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 2.5 }}
                    >
                        <span>{currentText}</span>
                        <span className="animate-pulse text-energy">|</span>
                    </motion.div>

                    {/* CTA Buttons */}
                    <motion.div
                        className="flex flex-wrap gap-4 justify-center lg:justify-start"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 2.7 }}
                    >
                        <a
                            href="#projects"
                            className="group relative px-7 py-3 rounded-lg font-semibold text-sm transition-all duration-300 overflow-hidden"
                            data-cursor-hover
                        >
                            <div className="absolute inset-0 bg-gradient-to-r from-electric to-blue-500 opacity-100 group-hover:opacity-90 transition-opacity" />
                            <div className="absolute inset-0 bg-gradient-to-r from-electric to-blue-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                            <span className="relative text-dark font-bold">View Projects</span>
                        </a>
                        <a
                            href="https://drive.google.com/file/d/1q3qXwwBI_KMFZSAKmrfXX1b9nMvZ7NZ4/view?usp=sharing"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-7 py-3 rounded-lg font-semibold text-sm border border-electric/30 text-electric hover:bg-electric/10 hover:border-electric/60 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,212,255,0.2)]"
                            data-cursor-hover
                        >
                            Download Resume
                        </a>
                    </motion.div>
                </motion.div>

                {/* 3D Energy Orb */}
                <motion.div
                    className="h-[350px] sm:h-[400px] lg:h-[500px] order-first lg:order-last"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 2.2, duration: 1 }}
                >
                    <Suspense
                        fallback={
                            <div className="w-full h-full flex items-center justify-center">
                                <div className="w-32 h-32 rounded-full border-2 border-electric/20 animate-pulse" />
                            </div>
                        }
                    >
                        <EnergyOrb />
                    </Suspense>
                </motion.div>
            </div>

        </section>
    );
};

export default Hero;
