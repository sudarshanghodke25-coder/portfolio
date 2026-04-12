"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal, Download } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 pt-20">
      {/* Glow Orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-glow/20 rounded-full blur-[120px] pointer-events-none mix-blend-screen" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/4 -translate-y-1/4 w-[400px] h-[400px] bg-purple-glow/20 rounded-full blur-[100px] pointer-events-none mix-blend-screen" />

      <div className="max-w-5xl mx-auto w-full z-10 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mb-8 flex animate-float"
        >
          <div className="glass-panel px-5 py-2.5 rounded-full flex items-center gap-3 border-primary-glow/30">
            <Terminal className="w-5 h-5 text-primary-glow" />
            <span className="text-sm md:text-base text-primary-glow tracking-widest uppercase font-semibold">
              Software Developer | Problem Solver | Technology Enthusiast
            </span>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl md:text-7xl lg:text-8xl font-bold heading-font tracking-tight mb-8"
        >
          Hi, I&apos;m <span className="text-foreground dark:text-white">Sudarshan Ghodke</span><br />
          <span className="text-gradient block mt-2 text-4xl md:text-5xl lg:text-6xl max-w-4xl mx-auto leading-tight">
            Building intelligent solutions & modern digital experiences that push the boundaries of technology.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-foreground/70 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          Hi, I&apos;m Sudarshan Ghodke, a passionate software developer who enjoys building modern applications and exploring innovative technologies. I have a strong interest in programming, system design, and creating efficient solutions to real-world problems.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6"
        >
          <a
            href="#projects"
            className="w-full sm:w-auto group relative px-8 py-4 bg-white text-black font-semibold rounded-full overflow-hidden transition-all hover:scale-105 shadow-[0_0_20px_rgba(255,255,255,0.2)] btn-hover-effect"
          >
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-primary-glow/20 to-purple-glow/20 opacity-0 group-hover:opacity-100 transition-opacity" />
            <span className="relative flex items-center justify-center gap-2">
              View Projects
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto px-8 py-4 rounded-full font-semibold border border-white/20 hover:bg-white/5 transition-colors focus:ring-2 focus:ring-white/50 text-center btn-hover-effect"
          >
            Hire Me
          </a>

          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto group flex items-center justify-center gap-2 px-8 py-4 rounded-full font-semibold border border-primary-glow/50 text-white bg-primary-glow/10 hover:bg-primary-glow/20 transition-all shadow-[0_0_15px_rgba(14,165,233,0.2)] hover:shadow-[0_0_25px_rgba(14,165,233,0.4)] btn-hover-effect"
          >
            <Download className="w-5 h-5 group-hover:-translate-y-1 transition-transform" />
            Download Resume
          </a>
        </motion.div>
      </div>
    </section>
  );
}
