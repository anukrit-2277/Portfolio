import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { FiCode, FiServer, FiDatabase, FiBookOpen } from 'react-icons/fi';
import skills from '../data/skills';

const iconMap = {
    frontend: FiCode,
    backend: FiServer,
    ai: FiDatabase,
    core: FiBookOpen,
};

/* ── Compact skill card with category icon ── */
const SkillCard = ({ category, index }) => {
    const Icon = iconMap[category.icon] || FiCode;

    return (
        <motion.div
            className="relative rounded-2xl p-5 overflow-hidden group"
            style={{
                background: `linear-gradient(135deg, ${category.color}08, ${category.color}03)`,
                border: `1px solid ${category.color}15`,
            }}
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{
                type: 'spring',
                stiffness: 300,
                damping: 20,
                delay: index * 0.1,
            }}
            whileHover={{
                borderColor: `${category.color}40`,
                boxShadow: `0 0 30px ${category.color}10`,
            }}
        >
            {/* Corner glow accent */}
            <div
                className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: `radial-gradient(circle, ${category.color}15, transparent 70%)`,
                }}
            />

            {/* Header */}
            <div className="flex items-center gap-2.5 mb-4">
                <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center"
                    style={{ background: `${category.color}15` }}
                >
                    <Icon style={{ color: category.color }} className="text-sm" />
                </div>
                <h3
                    className="text-xs font-bold uppercase tracking-widest"
                    style={{ color: `${category.color}bb` }}
                >
                    {category.category}
                </h3>
            </div>

            {/* Skill chips */}
            <div className="flex flex-wrap gap-2">
                {category.items.map((skill, i) => (
                    <motion.span
                        key={skill}
                        className="px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 cursor-default"
                        style={{
                            background: `${category.color}0a`,
                            border: `1px solid ${category.color}18`,
                            color: `${category.color}cc`,
                        }}
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            type: 'spring',
                            stiffness: 400,
                            damping: 18,
                            delay: index * 0.1 + i * 0.05 + 0.15,
                        }}
                        whileHover={{
                            scale: 1.1,
                            background: `${category.color}18`,
                            borderColor: `${category.color}50`,
                            boxShadow: `0 0 15px ${category.color}20`,
                        }}
                    >
                        {skill}
                    </motion.span>
                ))}
            </div>
        </motion.div>
    );
};

const About = () => {
    const ref = useRef(null);

    return (
        <section id="about" className="relative py-24 sm:py-32" ref={ref}>
            <div className="max-w-7xl mx-auto px-6">
                {/* Section header */}
                <motion.div
                    className="mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="font-mono text-sm text-electric/60 mb-2 tracking-wider">
                        {'// About Me'}
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
                        <span className="text-gradient">Who I Am</span>
                    </h2>
                </motion.div>

                {/* Bio — full width, clean */}
                <motion.div
                    className="max-w-3xl mb-16 space-y-4"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.15 }}
                >
                    <p className="text-white/70 leading-relaxed text-base sm:text-lg">
                        I'm a{' '}
                        <span className="text-electric font-semibold">BTech CSE</span>{' '}
                        student at{' '}
                        <span className="text-energy font-semibold">The LNM Institute of Information Technology</span>{' '}
                        <span className="text-white/40 font-mono text-sm">(2023–2027)</span>,
                        passionate about building production-grade software.
                    </p>
                    <p className="text-white/55 leading-relaxed">
                        I specialize in{' '}
                        <span className="text-electric">full-stack web development</span>{' '}
                        with the MERN stack, TypeScript, Python, and cloud platforms (GCP, Vercel).
                        I've shipped GenAI platforms, placement management systems, and investment analysis tools.
                    </p>
                </motion.div>

                {/* Skills — clean 2x2 grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12">
                    {skills.map((category, i) => (
                        <SkillCard key={category.category} category={category} index={i} />
                    ))}
                </div>

                {/* Quick stats — inline row */}
                <motion.div
                    className="flex flex-wrap justify-center gap-6"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                >
                    {[
                        { value: '6+', label: 'Languages', color: '#00d4ff' },
                        { value: '50+', label: 'Users Served', color: '#ff6b35' },
                        { value: '80+', label: 'Students Mentored', color: '#a855f7' },
                    ].map(({ value, label, color }, i) => (
                        <motion.div
                            key={label}
                            className="text-center px-6 py-4 glassmorphism rounded-xl min-w-[120px]"
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 + i * 0.08 }}
                            whileHover={{
                                boxShadow: `0 0 20px ${color}15`,
                                borderColor: `${color}30`,
                            }}
                        >
                            <p className="text-2xl font-black" style={{ color }}>{value}</p>
                            <p className="text-xs text-white/40 mt-1">{label}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default About;
