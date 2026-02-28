import { motion } from 'framer-motion';
import experienceData from '../data/experience';

const TimelineItem = ({ item, index, isLast }) => {
    return (
        <motion.div
            className="relative pl-8 sm:pl-12 pb-12"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
        >
            {/* Timeline line (energy beam) */}
            {!isLast && (
                <div className="absolute left-[11px] sm:left-[19px] top-8 bottom-0 w-px">
                    <motion.div
                        className="w-full h-full"
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: index * 0.2 + 0.3 }}
                        style={{
                            transformOrigin: 'top',
                            background:
                                'linear-gradient(180deg, #00d4ff 0%, rgba(0,212,255,0.1) 100%)',
                        }}
                    />
                </div>
            )}

            {/* Glowing dot */}
            <div className="absolute left-0 sm:left-2 top-1.5 w-6 h-6 rounded-full flex items-center justify-center">
                <motion.div
                    className="w-3 h-3 rounded-full bg-electric"
                    animate={{
                        boxShadow: [
                            '0 0 10px rgba(0,212,255,0.4)',
                            '0 0 20px rgba(0,212,255,0.6)',
                            '0 0 10px rgba(0,212,255,0.4)',
                        ],
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                />
                <div className="absolute inset-0 rounded-full border border-electric/20" />
            </div>

            {/* Content card */}
            <motion.div
                className="glassmorphism rounded-xl p-5 sm:p-6 hover:border-electric/30 transition-all duration-500"
                whileHover={{
                    boxShadow: '0 0 30px rgba(0, 212, 255, 0.1)',
                    scale: 1.01,
                }}
            >
                {/* Period & location badges */}
                <div className="flex flex-wrap gap-2 mb-3">
                    <span className="inline-block px-3 py-1 text-xs font-mono rounded-full bg-electric/10 text-electric/70 border border-electric/10">
                        {item.period}
                    </span>
                    {item.location && (
                        <span className="inline-block px-3 py-1 text-xs font-mono rounded-full bg-energy/10 text-energy/70 border border-energy/10">
                            {item.location}
                        </span>
                    )}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white mb-1">
                    {item.role}
                </h3>
                <p className="text-energy text-sm font-medium mb-3">{item.company}</p>
                <p className="text-white/50 text-sm leading-relaxed mb-4">
                    {item.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2">
                    {item.highlights.map((highlight, i) => (
                        <motion.li
                            key={i}
                            className="flex items-start gap-2 text-sm text-white/60"
                            initial={{ opacity: 0, x: -10 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 + i * 0.1 + 0.4 }}
                        >
                            <span className="text-electric mt-1 text-xs">▹</span>
                            {highlight}
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </motion.div>
    );
};

const Experience = () => {
    return (
        <section id="experience" className="relative py-24 sm:py-32">
            {/* Background energy accent */}
            <div
                className="absolute right-0 top-1/2 -translate-y-1/2 w-[300px] h-[500px] opacity-5 blur-[100px] pointer-events-none"
                style={{
                    background:
                        'radial-gradient(circle, #ff6b35 0%, transparent 60%)',
                }}
            />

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
                        {'// Experience'}
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
                        <span className="text-gradient">Where I've Worked</span>
                    </h2>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    {experienceData.map((item, index) => (
                        <TimelineItem
                            key={item.role}
                            item={item}
                            index={index}
                            isLast={index === experienceData.length - 1}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
