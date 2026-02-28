import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Loader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [show, setShow] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setShow(false);
                        setTimeout(() => onComplete?.(), 500);
                    }, 400);
                    return 100;
                }
                return prev + Math.random() * 15 + 5;
            });
        }, 100);

        return () => clearInterval(interval);
    }, [onComplete]);

    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    className="fixed inset-0 z-[10000] flex flex-col items-center justify-center bg-dark"
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 0.5, ease: 'easeInOut' }}
                >
                    {/* Energy orb loader */}
                    <motion.div
                        className="relative mb-8"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                    >
                        <div className="w-16 h-16 rounded-full border-2 border-electric/20" />
                        <div
                            className="absolute inset-0 w-16 h-16 rounded-full border-2 border-transparent"
                            style={{
                                borderTopColor: '#00d4ff',
                                borderRightColor: '#ff6b35',
                            }}
                        />
                        <div
                            className="absolute inset-2 w-12 h-12 rounded-full"
                            style={{
                                background:
                                    'radial-gradient(circle, rgba(0,212,255,0.3) 0%, transparent 70%)',
                            }}
                        />
                    </motion.div>

                    {/* Name */}
                    <motion.p
                        className="font-mono text-sm text-electric/60 tracking-widest mb-4"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.2 }}
                    >
                        &lt;Anukrit /&gt;
                    </motion.p>

                    {/* Progress bar */}
                    <div className="w-48 h-0.5 bg-dark-200 rounded-full overflow-hidden">
                        <motion.div
                            className="h-full rounded-full"
                            style={{
                                background: 'linear-gradient(90deg, #00d4ff, #ff6b35)',
                                width: `${Math.min(progress, 100)}%`,
                            }}
                            transition={{ duration: 0.1 }}
                        />
                    </div>

                    {/* Loading text */}
                    <motion.p
                        className="font-mono text-xs text-white/30 mt-3"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                    >
                        Powering up...
                    </motion.p>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default Loader;
