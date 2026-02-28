import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';

const socialLinks = [
    { icon: FiGithub, href: '#', label: 'GitHub' },
    { icon: FiLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FiTwitter, href: '#', label: 'Twitter' },
    { icon: FiMail, href: 'mailto:23ucs747@lnmiit.ac.in', label: 'Email' },
];

const Footer = () => {
    return (
        <footer className="relative py-12 border-t border-white/5">
            {/* Top glow line */}
            <div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px"
                style={{
                    background:
                        'linear-gradient(90deg, transparent, #00d4ff, transparent)',
                }}
            />

            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
                    {/* Logo */}
                    <motion.a
                        href="#home"
                        className="font-mono text-sm text-electric/50 hover:text-electric transition-colors"
                        whileHover={{ scale: 1.05 }}
                        data-cursor-hover
                    >
                        &lt;Anukrit Pundir /&gt;
                    </motion.a>

                    {/* Social links */}
                    <div className="flex items-center gap-4">
                        {socialLinks.map(({ icon: Icon, href, label }) => (
                            <a
                                key={label}
                                href={href}
                                className="w-9 h-9 rounded-lg bg-dark-200 flex items-center justify-center text-white/40 hover:text-electric hover:bg-electric/10 transition-all duration-300"
                                aria-label={label}
                                data-cursor-hover
                            >
                                <Icon size={16} />
                            </a>
                        ))}
                    </div>

                    {/* Copyright */}
                    <p className="text-xs text-white/20 font-mono">
                        © {new Date().getFullYear()} • Built with ⚡
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
