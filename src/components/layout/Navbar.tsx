"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Menu, X, Sun, Moon } from "lucide-react";
import { useTheme } from "next-themes";

const NAV_LINKS = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
];

export function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const { theme, setTheme } = useTheme();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        queueMicrotask(() => setMounted(true));
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const toggleTheme = () => {
        setTheme(theme === "dark" ? "light" : "dark");
    };

    return (
        <motion.header
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center pt-6 px-4 md:px-0",
                scrolled ? "pt-4" : "pt-6"
            )}
        >
            <nav
                className={cn(
                    "glass-panel w-full max-w-5xl px-6 py-3 flex items-center justify-between gap-8 rounded-full transition-all duration-500 relative",
                    scrolled ? "shadow-[0_0_20px_rgba(14,165,233,0.2)] bg-space-dark/85 dark:bg-space-dark/85 backdrop-blur-xl" : ""
                )}
            >
                {/* Logo & Theme Toggle Container */}
                <div className="flex items-center gap-4">
                    <span className="text-xl font-bold heading-font text-foreground drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] pr-4 border-r border-black/20 dark:border-white/20">
                        Sudarshan.
                    </span>

                    {/* Theme Toggle Button */}
                    {mounted && (
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/10 transition-colors text-foreground focus:outline-none"
                            aria-label="Toggle Theme"
                        >
                            {theme === "dark" ? <Sun className="w-5 h-5 text-yellow-400" /> : <Moon className="w-5 h-5 text-purple-600" />}
                        </button>
                    )}
                </div>

                {/* Desktop Menu */}
                <ul className="hidden md:flex items-center gap-6">
                    {NAV_LINKS.map((link) => (
                        <li key={link.name}>
                            <a
                                href={link.href}
                                className="text-sm text-foreground/80 hover:text-foreground transition-colors relative group font-medium"
                            >
                                {link.name}
                                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-primary-glow group-hover:w-full transition-all duration-300 shadow-[0_0_8px_rgba(14,165,233,0.8)]" />
                            </a>
                        </li>
                    ))}
                </ul>

                <a
                    href="#contact"
                    className="hidden md:inline-flex px-5 py-2 rounded-full text-sm font-semibold bg-primary-glow/20 text-foreground border border-primary-glow/50 hover:bg-primary-glow/40 transition-colors shadow-[0_0_15px_rgba(14,165,233,0.3)] hover:shadow-[0_0_25px_rgba(14,165,233,0.5)]"
                >
                    Contact
                </a>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden p-2 text-foreground focus:outline-none ml-auto"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </nav>

            {/* Mobile Dropdown Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -20, scale: 0.95 }}
                        transition={{ duration: 0.2 }}
                        className="absolute top-24 left-4 right-4 glass-panel rounded-2xl p-6 flex flex-col items-center gap-6 md:hidden shadow-lg bg-background/95 backdrop-blur-3xl border border-black/10 dark:border-white/20 origin-top"
                    >
                        <ul className="flex flex-col items-center gap-4 w-full">
                            {NAV_LINKS.map((link) => (
                                <li key={link.name} className="w-full text-center border-b border-foreground/10 pb-3 last:border-0 last:pb-0">
                                    <a
                                        href={link.href}
                                        onClick={() => setIsOpen(false)}
                                        className="text-lg text-foreground/80 hover:text-foreground hover:scale-105 transition-all font-medium block"
                                    >
                                        {link.name}
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <a
                            href="#contact"
                            onClick={() => setIsOpen(false)}
                            className="w-full text-center px-5 py-3 rounded-full text-sm font-semibold bg-primary-glow/20 text-foreground border border-primary-glow/50 hover:bg-primary-glow/40 transition-colors shadow-[0_0_15px_rgba(14,165,233,0.3)]"
                        >
                            Contact
                        </a>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
