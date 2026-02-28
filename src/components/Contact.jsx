import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSend, FiCheckCircle, FiMail } from 'react-icons/fi';

const Contact = () => {
    const [form, setForm] = useState({ name: '', email: '', message: '' });
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        // Construct mailto link
        const subject = encodeURIComponent(`Portfolio Contact from ${form.name}`);
        const body = encodeURIComponent(
            `Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`
        );
        window.open(`mailto:23ucs747@lnmiit.ac.in?subject=${subject}&body=${body}`);

        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setForm({ name: '', email: '', message: '' });
        }, 3000);
    };

    const handleChange = (e) => {
        setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    };

    return (
        <section id="contact" className="relative py-24 sm:py-32">
            {/* Background glow */}
            <div
                className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[500px] h-[400px] opacity-10 blur-[120px] pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, #00d4ff 0%, transparent 60%)',
                }}
            />

            <div className="max-w-2xl mx-auto px-6">
                {/* Section header */}
                <motion.div
                    className="mb-16 text-center"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <p className="font-mono text-sm text-electric/60 mb-2 tracking-wider">
                        {'// Contact'}
                    </p>
                    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black">
                        <span className="text-gradient">Get In Touch</span>
                    </h2>
                    <p className="text-white/40 mt-3">
                        Have a project in mind? Let's build something amazing together.
                    </p>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    <AnimatePresence mode="wait">
                        {submitted ? (
                            <motion.div
                                key="success"
                                className="glassmorphism rounded-2xl p-10 text-center"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                                >
                                    <FiCheckCircle className="text-electric text-5xl mx-auto mb-4" />
                                </motion.div>
                                <h3 className="text-xl font-bold text-white mb-2">
                                    Message Sent!
                                </h3>
                                <p className="text-white/50 text-sm">
                                    Thanks for reaching out. I'll get back to you soon.
                                </p>
                            </motion.div>
                        ) : (
                            <motion.form
                                key="form"
                                className="glassmorphism rounded-2xl p-6 sm:p-8 space-y-5"
                                onSubmit={handleSubmit}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                            >
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                    <div>
                                        <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-wider">
                                            Name
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={form.name}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-dark-200 border border-white/5 rounded-lg text-white text-sm focus:outline-none focus:border-electric/40 focus:shadow-[0_0_15px_rgba(0,212,255,0.1)] transition-all placeholder:text-white/20"
                                            placeholder="Your name"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-wider">
                                            Email
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={form.email}
                                            onChange={handleChange}
                                            required
                                            className="w-full px-4 py-3 bg-dark-200 border border-white/5 rounded-lg text-white text-sm focus:outline-none focus:border-electric/40 focus:shadow-[0_0_15px_rgba(0,212,255,0.1)] transition-all placeholder:text-white/20"
                                            placeholder="you@email.com"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs text-white/40 font-mono mb-2 uppercase tracking-wider">
                                        Message
                                    </label>
                                    <textarea
                                        name="message"
                                        value={form.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-3 bg-dark-200 border border-white/5 rounded-lg text-white text-sm focus:outline-none focus:border-electric/40 focus:shadow-[0_0_15px_rgba(0,212,255,0.1)] transition-all resize-none placeholder:text-white/20"
                                        placeholder="Tell me about your project..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="group w-full relative px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 overflow-hidden"
                                    data-cursor-hover
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-electric to-blue-500 opacity-100 group-hover:opacity-90 transition-opacity" />
                                    <div className="absolute inset-0 bg-gradient-to-r from-electric to-blue-500 opacity-0 group-hover:opacity-100 blur-xl transition-opacity" />
                                    <span className="relative flex items-center justify-center gap-2 text-dark font-bold">
                                        <FiSend />
                                        Send Message
                                    </span>
                                </button>
                            </motion.form>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Direct email link */}
                <motion.div
                    className="text-center mt-8"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 }}
                >
                    <a
                        href="mailto:23ucs747@lnmiit.ac.in"
                        className="inline-flex items-center gap-2 text-sm text-white/30 hover:text-electric transition-colors"
                        data-cursor-hover
                    >
                        <FiMail size={14} />
                        <span className="font-mono">23ucs747@lnmiit.ac.in</span>
                    </a>
                </motion.div>
            </div>
        </section>
    );
};

export default Contact;
