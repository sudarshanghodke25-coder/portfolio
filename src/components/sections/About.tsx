"use client";

import { motion } from "framer-motion";

export function About() {
    return (
        <section id="about" className="py-32 px-4 relative">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold heading-font mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        About Me
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-glow to-purple-glow mx-auto rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="glass-panel p-8 md:p-12 rounded-3xl relative overflow-hidden group hover:border-primary-glow/30 transition-all duration-500"
                >
                    <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-glow/10 rounded-full blur-[100px] pointer-events-none transition-opacity duration-500 group-hover:opacity-100 opacity-50" />

                    <div className="space-y-6 text-foreground/80 text-lg md:text-xl leading-relaxed relative z-10">
                        <p className="first-letter:text-6xl first-letter:font-bold first-letter:text-primary-glow first-letter:mr-3 first-letter:float-left first-letter:leading-[0.8]">
                            Sudarshan Ghodke is an aspiring software developer with a strong foundation in programming and problem solving. He has experience working with multiple programming languages and enjoys building efficient, scalable, and user-focused software solutions.
                        </p>
                        <p>
                            His interests include software development, database systems, and modern application design. He is passionate about learning new technologies and continuously improving his technical expertise while working on innovative projects.
                        </p>

                        <div className="pt-8 flex justify-center">
                            <a
                                href="#skills"
                                className="inline-flex items-center gap-2 text-primary-glow hover:text-white transition-colors border-b border-primary-glow/30 hover:border-white pb-1 font-medium"
                            >
                                Discover My Tech Stack
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
