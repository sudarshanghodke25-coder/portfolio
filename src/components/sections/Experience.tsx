"use client";

import { motion } from "framer-motion";
import { Briefcase, GraduationCap, Library } from "lucide-react";

const EXPERIENCES = [
    {
        type: "learning",
        role: "Second Year Computer Science Student",
        company: "University",
        period: "2023 - Present",
        description: "Currently pursuing my degree in Computer Science while developing strong programming and software development skills. I actively work on personal projects, explore modern technologies, and practice problem-solving through coding.",
        skills: ["Programming in C, C++, Java, and Python", "Understanding data structures and algorithms", "Learning database concepts and management", "Designing interfaces using Figma", "Building personal projects to improve practical development skills"],
    },
];

export function Experience() {
    return (
        <section id="experience" className="py-32 px-4 relative w-full overflow-hidden">
            <div className="max-w-4xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <h2 className="text-4xl md:text-5xl font-bold heading-font mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)] dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Experience & Learning
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-primary-glow to-purple-glow mx-auto rounded-full shadow-[0_0_10px_rgba(14,165,233,0.5)]" />
                </motion.div>

                <div className="relative">
                    {/* Timeline Line */}
                    <div className="absolute left-[39px] md:left-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary-glow/50 via-purple-glow/30 to-transparent -translate-x-1/2" />

                    {EXPERIENCES.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ duration: 0.6, delay: index * 0.2 }}
                            className={`relative flex flex-col md:flex-row gap-8 mb-16 last:mb-0 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Timeline Center Node */}
                            <div className="absolute left-10 md:left-1/2 top-0 -translate-x-1/2 -mt-2">
                                <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center border-primary-glow/50 text-primary-glow shadow-[0_0_15px_rgba(14,165,233,0.3)] bg-space-dark dark:bg-space-dark group hover:bg-primary-glow/10 transition-colors">
                                    {exp.type === "work" ? <Briefcase className="w-5 h-5" /> : <GraduationCap className="w-5 h-5" />}
                                </div>
                            </div>

                            {/* Content */}
                            <div className="md:w-1/2 pl-24 md:pl-0">
                                <div
                                    className={`glass-panel p-8 rounded-3xl group hover:border-primary-glow/40 transition-all duration-300 relative overflow-hidden ${index % 2 === 0 ? "md:mr-16" : "md:ml-16"
                                        }`}
                                >
                                    <div className={`absolute top-0 w-full h-1 bg-gradient-to-r ${exp.type === "work" ? "from-primary-glow to-cyan-400" : "from-purple-glow to-fuchsia-400"} left-0 opacity-50 group-hover:opacity-100 transition-opacity`} />

                                    <div className="flex flex-col gap-2 mb-4">
                                        <span className="inline-block px-3 py-1 bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-full text-xs font-semibold text-primary-glow/80 tracking-wider w-max mb-2">
                                            {exp.period}
                                        </span>
                                        <h3 className="text-2xl font-bold text-foreground group-hover:text-primary-glow transition-colors">
                                            {exp.role}
                                        </h3>
                                        <h4 className="text-lg text-foreground/80 font-medium flex items-center gap-2">
                                            {exp.company}
                                        </h4>
                                    </div>
                                    <p className="text-foreground/70 leading-relaxed mb-4">
                                        {exp.description}
                                    </p>
                                    {exp.skills && (
                                        <ul className="list-disc pl-5 space-y-1 text-foreground/80">
                                            {exp.skills.map((skill, i) => (
                                                <li key={i} className="text-sm">{skill}</li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
