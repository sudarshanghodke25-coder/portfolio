"use client";

import { motion } from "framer-motion";
import { FloatingCard } from "@/components/ui/FloatingCard";
import {
    Code2, Database, BrainCircuit, Figma,
    GitBranch, Github, TerminalSquare, Layers, Code, Settings
} from "lucide-react";

const SKILL_CATEGORIES = [
    {
        title: "Programming Languages",
        skills: [
            { name: "C", icon: Code },
            { name: "C++", icon: Code2 },
            { name: "Java", icon: Layers },
            { name: "Python", icon: TerminalSquare },
        ],
        color: "from-sky-400/20 to-blue-600/20",
        borderGlow: "group-hover:border-sky-400/40 group-hover:shadow-[0_0_30px_rgba(56,189,248,0.2)]"
    },
    {
        title: "Technical Skills",
        skills: [
            { name: "Database Management", icon: Database },
            { name: "Object-Oriented Programming", icon: Settings },
            { name: "Problem Solving", icon: BrainCircuit },
            { name: "Algorithmic Thinking", icon: BrainCircuit },
        ],
        color: "from-purple-500/20 to-fuchsia-600/20",
        borderGlow: "group-hover:border-purple-400/40 group-hover:shadow-[0_0_30px_rgba(192,132,252,0.2)]"
    },
    {
        title: "Tools & Technologies",
        skills: [
            { name: "Figma", icon: Figma },
            { name: "Git", icon: GitBranch },
            { name: "GitHub", icon: Github },
            { name: "VS Code", icon: TerminalSquare },
        ],
        color: "from-emerald-400/20 to-teal-600/20",
        borderGlow: "group-hover:border-emerald-400/40 group-hover:shadow-[0_0_30px_rgba(52,211,153,0.2)]"
    }
];

export function Skills() {
    return (
        <section id="skills" className="py-24 px-4 relative z-10 w-full">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold heading-font mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Technical Arsenal
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-glow to-primary-glow mx-auto rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)]" />
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {SKILL_CATEGORIES.map((category, catIdx) => (
                        <FloatingCard key={category.title} delay={catIdx * 0.2} className={`p-8 group transition-all duration-500 ${category.borderGlow}`}>
                            <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-br ${category.color} transition-opacity duration-500 -z-10 rounded-2xl`} />

                            <h3 className="text-xl font-bold text-white mb-8 text-center tracking-wide heading-font drop-shadow-md">
                                {category.title}
                            </h3>

                            <div className="grid grid-cols-2 gap-4">
                                {category.skills.map((skill, idx) => (
                                    <motion.div
                                        key={skill.name}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        whileInView={{ opacity: 1, scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: catIdx * 0.2 + idx * 0.1, duration: 0.4 }}
                                        className="flex flex-col items-center justify-center p-3 bg-white/5 border border-white/5 rounded-xl hover:bg-white/10 hover:border-white/20 transition-all group/skill hover:-translate-y-1 text-center"
                                    >
                                        <skill.icon className="w-6 h-6 mb-2 text-foreground/50 group-hover/skill:text-white transition-colors drop-shadow-sm" />
                                        <span className="text-xs font-medium text-foreground/80 group-hover/skill:text-white transition-colors leading-tight">
                                            {skill.name}
                                        </span>
                                    </motion.div>
                                ))}
                            </div>
                        </FloatingCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
