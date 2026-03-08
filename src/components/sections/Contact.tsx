"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Loader2, Github, Linkedin, Mail, Instagram } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";

const contactSchema = z.object({
    name: z.string().min(1, "Name cannot be empty"),
    email: z.string().email("Email must be valid"),
    message: z.string().min(1, "Message cannot be empty"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

export function Contact() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm<ContactFormValues>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactFormValues) => {
        setIsSubmitting(true);
        try {
            // Using Web3Forms for reliable email routing
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Accept": "application/json",
                },
                body: JSON.stringify({
                    access_key: "5808e5e3-ec83-4369-b5ff-f0fffb1f26d7",
                    to_email: "sudarshanghodke25@gmail.com",
                    name: data.name,
                    email: data.email,
                    message: data.message,
                    subject: `New Portfolio Message from ${data.name}`
                }),
            });

            const result = await response.json();

            // Log the exact response to dev tools for easy debugging
            console.log("Web3Forms API Response:", result);

            if (!response.ok || !result.success) {
                throw new Error("Transmission failed. Please try again.");
            }

            toast.success("🚀 Message transmitted successfully", {
                description: "I will connect with you soon.",
                duration: 5000,
            });
            reset(); // Clear form fields
        } catch (error: any) {
            toast.error("Transmission failed", {
                description: "Please try again.",
                duration: 8000, // Keep error visible longer for reading
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section id="contact" className="py-20 md:py-32 px-4 relative z-10 w-full">
            <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 md:gap-16 items-start">
                {/* Contact Info Group */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="lg:w-1/3 flex flex-col"
                >
                    <h2 className="text-4xl md:text-5xl font-bold heading-font mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">
                        Let's Connect
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-purple-glow to-primary-glow rounded-full shadow-[0_0_10px_rgba(139,92,246,0.5)] mb-8" />

                    <p className="text-foreground/70 text-base md:text-lg mb-8 md:mb-10">
                        Have a project in mind, looking to collaborate, or just want to chat about technology? Send me a message.
                    </p>

                    <div className="space-y-6">
                        <h3 className="text-xl font-bold text-foreground drop-shadow-[0_0_10px_rgba(255,255,255,0.8)] dark:text-white tracking-wide">Sudarshan Ghodke</h3>

                        <a href="mailto:sudarshanghodke25@gmail.com" className="flex items-center gap-4 text-foreground/80 hover:text-primary-glow transition-colors group animate-antigravity" style={{ animationDelay: '0s' }}>
                            <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 group-hover:bg-primary-glow/10 transition-all duration-300 shadow-[0_0_0_rgba(14,165,233,0)] group-hover:shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                                <Mail className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-foreground/50">Email</p>
                                <p className="font-medium text-foreground dark:text-white/90">sudarshanghodke25@gmail.com</p>
                            </div>
                        </a>

                        <a href="https://github.com/sudarshanghodke25-coder" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-foreground/80 hover:text-foreground dark:hover:text-white transition-colors group animate-antigravity" style={{ animationDelay: '0.5s' }}>
                            <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 group-hover:bg-black/5 dark:group-hover:bg-white/10 transition-all duration-300 shadow-[0_0_0_rgba(255,255,255,0)] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                                <Github className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="text-sm text-foreground/50">GitHub</p>
                                <p className="font-medium text-foreground dark:text-white/90">sudarshanghodke25-coder</p>
                            </div>
                        </a>

                        <a href="https://www.linkedin.com/in/sudarshan-ghodke-a211a2378/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-foreground/80 hover:text-[#0077b5] transition-colors group animate-antigravity" style={{ animationDelay: '1s' }}>
                            <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 group-hover:bg-[#0077b5]/20 transition-all duration-300 border-black/10 dark:border-white/10 group-hover:border-[#0077b5]/30 group-hover:text-[#0077b5] shadow-[0_0_0_rgba(0,119,181,0)] group-hover:shadow-[0_0_15px_rgba(0,119,181,0.3)]">
                                <Linkedin className="w-5 h-5 group-hover:text-[#0077b5]" />
                            </div>
                            <div>
                                <p className="text-sm text-foreground/50">LinkedIn</p>
                                <p className="font-medium text-foreground dark:text-white/90">Sudarshan Ghodke</p>
                            </div>
                        </a>

                        <a href="https://www.instagram.com/darshan_ghodke_?igsh=NXU2bDQyN2J0a20y" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-foreground/80 hover:text-[#E1306C] transition-colors group animate-antigravity" style={{ animationDelay: '1.5s' }}>
                            <div className="w-12 h-12 rounded-full glass-panel flex items-center justify-center group-hover:scale-110 group-hover:bg-[#E1306C]/10 transition-all duration-300 border-black/10 dark:border-white/10 group-hover:border-[#E1306C]/30 shadow-[0_0_0_rgba(225,48,108,0)] group-hover:shadow-[0_0_15px_rgba(225,48,108,0.3)]">
                                <Instagram className="w-5 h-5 group-hover:text-[#E1306C]" />
                            </div>
                            <div>
                                <p className="text-sm text-foreground/50">Instagram</p>
                                <p className="font-medium text-foreground dark:text-white/90">@darshan_ghodke_</p>
                            </div>
                        </a>
                    </div>
                </motion.div>

                {/* Form Group */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="lg:w-2/3 w-full glass-panel p-6 md:p-12 rounded-3xl border-black/10 dark:border-white/10 hover:border-primary-glow/30 transition-colors relative overflow-hidden animate-antigravity"
                    style={{ animationDelay: '2s' }}
                >
                    <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary-glow/10 rounded-full blur-[80px]" />
                    <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-glow/10 rounded-full blur-[80px]" />

                    <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 flex flex-col gap-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground/80 ml-1">Name</label>
                                <input
                                    type="text"
                                    placeholder="Your Name"
                                    {...register("name")}
                                    disabled={isSubmitting}
                                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-foreground dark:text-white placeholder:text-foreground/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary-glow/60 focus:bg-black/10 dark:focus:bg-white/10 transition-all disabled:opacity-50 shadow-[0_0_0_rgba(14,165,233,0)] focus:shadow-[0_0_15px_rgba(14,165,233,0.15)]"
                                />
                                {errors.name && <p className="text-red-500 dark:text-red-400 text-sm ml-1">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-medium text-foreground/80 ml-1">Email</label>
                                <input
                                    type="email"
                                    placeholder="your.email@example.com"
                                    {...register("email")}
                                    disabled={isSubmitting}
                                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-foreground dark:text-white placeholder:text-foreground/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary-glow/60 focus:bg-black/10 dark:focus:bg-white/10 transition-all disabled:opacity-50 shadow-[0_0_0_rgba(14,165,233,0)] focus:shadow-[0_0_15px_rgba(14,165,233,0.15)]"
                                />
                                {errors.email && <p className="text-red-500 dark:text-red-400 text-sm ml-1">{errors.email.message}</p>}
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-foreground/80 ml-1">Message</label>
                            <textarea
                                rows={5}
                                placeholder="How can I help you?"
                                {...register("message")}
                                disabled={isSubmitting}
                                className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-xl px-4 py-3 text-foreground dark:text-white placeholder:text-foreground/30 dark:placeholder:text-white/30 focus:outline-none focus:ring-2 focus:ring-primary-glow/60 focus:bg-black/10 dark:focus:bg-white/10 transition-all resize-none disabled:opacity-50 shadow-[0_0_0_rgba(14,165,233,0)] focus:shadow-[0_0_15px_rgba(14,165,233,0.15)]"
                            />
                            {errors.message && <p className="text-red-500 dark:text-red-400 text-sm ml-1">{errors.message.message}</p>}
                        </div>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="mt-4 group relative w-full sm:w-auto self-start px-8 py-4 bg-primary-glow/10 text-primary-glow dark:text-white font-medium rounded-xl flex items-center justify-center gap-3 border border-primary-glow/50 hover:bg-primary-glow/20 hover:scale-[1.02] transition-all shadow-[0_0_20px_rgba(14,165,233,0.2)] hover:shadow-[0_0_30px_rgba(14,165,233,0.4)] overflow-hidden disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:scale-100"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                {isSubmitting ? (
                                    <>
                                        Sending transmission...
                                        <Loader2 className="w-4 h-4 animate-spin text-primary-glow dark:text-white" />
                                    </>
                                ) : (
                                    <>
                                        Send Transmission
                                        <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    </>
                                )}
                            </span>
                        </button>
                    </form>
                </motion.div>
            </div>
        </section>
    );
}
