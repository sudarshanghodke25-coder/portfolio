"use client";

import { motion } from "framer-motion";
import { FloatingCard } from "@/components/ui/FloatingCard";
import { ExternalLink, Github, Code, Play } from "lucide-react";

const PROJECTS = [
    {
        title: "Smart Task Manager",
        description: "A productivity web application designed to help users organize tasks, track deadlines, and improve workflow efficiency.",
        tech: ["Java", "Database", "UI Design"],
        github: "https://github.com",
        live: "https://example.com",
        image: "/project-nova.jpg",
        tagline: "Productivity"
    },
    {
        title: "Student Database Management System",
        description: "A database-driven system for managing student records, enabling efficient storage, retrieval, and management of academic information.",
        tech: ["C++", "Database"],
        github: "https://github.com",
        live: "https://example.com",
        image: "/quantum-store.jpg",
        tagline: "Information System"
    },
    {
        title: "Personal Portfolio Website",
        description: "A futuristic anti-gravity themed developer portfolio showcasing skills, projects, and professional information with modern UI/UX design.",
        tech: ["Modern Web Development", "UI Design", "Figma"],
        github: "https://github.com",
        live: "https://example.com",
        image: "/nexus-dashboard.jpg",
        tagline: "Portfolio"
    },
];

export function Projects() {
    return (
        <section id="projects" className="py-32 px-4 relative z-10 w-full">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold heading-font mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Selected Works
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-glow to-primary-glow mx-auto rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                    <p className="text-foreground/70 mt-8 max-w-2xl mx-auto text-lg">
                        A showcase of my recent engineering and design endeavors.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {PROJECTS.map((project, index) => (
                        <FloatingCard key={project.title} delay={index * 0.2} className="p-0 border-white/5 rounded-3xl group overflow-hidden">
                            <div className="relative h-56 w-full bg-space-dark dark:bg-space-dark overflow-hidden">
                                {/* Abstract Pattern Fallback for images */}
                                <div className={`absolute inset-0 bg-gradient-to-br transition-transform duration-700 group-hover:scale-110 opacity-70 ${index === 0 ? 'from-blue-900/40 to-sky-500/20' : index === 1 ? 'from-purple-900/40 to-fuchsia-500/20' : 'from-emerald-900/40 to-teal-500/20'}`} />
                                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 dark:opacity-30 mix-blend-overlay" />

                                <div className="absolute top-4 left-4">
                                    <span className="px-3 py-1 bg-white/50 dark:bg-black/50 backdrop-blur-md text-foreground dark:text-white/90 text-xs font-semibold rounded-full border border-black/10 dark:border-white/10 uppercase tracking-wider">
                                        {project.tagline}
                                    </span>
                                </div>

                                <div className="absolute bottom-0 left-0 w-full h-2/3 bg-gradient-to-t from-white/50 dark:from-black to-transparent z-10" />

                                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/40 dark:bg-black/40 backdrop-blur-sm z-20">
                                    <a href={project.github} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-black/5 hover:bg-black/10 dark:bg-white/10 dark:hover:bg-white/20 border border-black/20 dark:border-white/20 rounded-full text-foreground dark:text-white transition-all transform hover:scale-105 btn-hover-effect">
                                        <Github className="w-4 h-4" />
                                        <span className="text-sm font-medium">Code</span>
                                    </a>
                                    <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-4 py-2 bg-primary-glow/20 hover:bg-primary-glow/40 border border-primary-glow/50 rounded-full text-primary-glow dark:text-white transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(14,165,233,0.3)] btn-hover-effect">
                                        <Play className="w-4 h-4" />
                                        <span className="text-sm font-medium">View</span>
                                    </a>
                                </div>
                            </div>

                            <div className="p-8 relative z-10 bg-white/80 dark:bg-space-black/80 backdrop-blur-xl border-t border-black/5 dark:border-white/5 h-full">
                                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary-glow transition-colors leading-tight">
                                    {project.title}
                                </h3>
                                <p className="text-foreground/70 mb-6 leading-relaxed line-clamp-3">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mt-auto">
                                    {project.tech.map((tech) => (
                                        <span
                                            key={tech}
                                            className="px-3 py-1 text-xs font-medium text-foreground/80 dark:text-white/80 bg-black/5 dark:bg-white/5 rounded-md border border-black/10 dark:border-white/10 flex items-center gap-1"
                                        >
                                            <Code className="w-3 h-3 text-primary-glow opacity-70" />
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </FloatingCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
