import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import projects from '../data/projects';

const ProjectCard = ({ project, index }) => {
    return (
        <motion.div
            className="group relative rounded-xl overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            whileHover={{
                scale: 1.02,
                rotateY: 3,
                rotateX: -2,
            }}
            style={{ transformStyle: 'preserve-3d', perspective: '1000px' }}
        >
            {/* Animated neon border */}
            <div
                className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"
                style={{
                    background:
                        'linear-gradient(135deg, #00d4ff, #ff6b35, #00d4ff, #ff6b35)',
                    backgroundSize: '300% 300%',
                    animation: 'energy-flow 3s ease-in-out infinite',
                    padding: '1px',
                }}
            >
                <div className="w-full h-full bg-dark-100 rounded-xl" />
            </div>

            {/* Card content */}
            <div className="relative glassmorphism rounded-xl p-6 h-full z-10 group-hover:bg-dark-100/90 transition-colors duration-300">
                {/* Project image placeholder */}
                <div className="w-full h-40 rounded-lg mb-5 overflow-hidden bg-gradient-to-br from-electric/10 to-energy/10 flex items-center justify-center">
                    <div className="text-center">
                        <div className="text-4xl mb-2 opacity-40">
                            {index === 0 && '🤖'}
                            {index === 1 && '🔐'}
                            {index === 2 && '📝'}
                            {index === 3 && '⚡'}
                        </div>
                        <p className="text-xs text-white/30 font-mono">{project.title}</p>
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-electric transition-colors">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-white/50 mb-4 leading-relaxed line-clamp-3">
                    {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-2 mb-5">
                    {project.techStack.map((tech) => (
                        <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-mono rounded-full bg-electric/10 text-electric/70 border border-electric/10"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Links */}
                <div className="flex gap-4">
                    <a
                        href={project.github}
                        className="flex items-center gap-2 text-sm text-white/50 hover:text-electric transition-colors"
                        data-cursor-hover
                    >
                        <FiGithub size={16} />
                        <span>Code</span>
                    </a>
                    <a
                        href={project.live}
                        className="flex items-center gap-2 text-sm text-white/50 hover:text-energy transition-colors"
                        data-cursor-hover
                    >
                        <FiExternalLink size={16} />
                        <span>Live</span>
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

const Projects = () => {
    return (
        <section id="projects" className="relative py-24 sm:py-32">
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
                        {'// Projects'}
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
                        <span className="text-gradient">Things I've Built</span>
                    </h2>
                    <p className="text-white/40 mt-3 max-w-lg">
                        A selection of projects that showcase my skills in full-stack development, AI integration, and creative problem-solving.
                    </p>
                </motion.div>

                {/* Project grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                    {projects.map((project, index) => (
                        <ProjectCard
                            key={project.title}
                            project={project}
                            index={index}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
