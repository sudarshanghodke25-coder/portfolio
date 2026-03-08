import { Github, Linkedin, Mail, Instagram } from "lucide-react";

export function Footer() {
    return (
        <footer className="relative border-t border-white/10 pt-16 pb-8 overflow-hidden z-10 w-full">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-primary-glow/50 to-transparent" />

            <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-4 md:divide-x md:divide-white/20">
                    <span className="text-2xl font-bold heading-font text-white drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
                        Sudarshan Ghodke.
                    </span>
                    <span className="text-foreground/50 text-sm md:pl-4">
                        © {new Date().getFullYear()} All rights reserved.
                    </span>
                </div>

                <div className="flex items-center gap-6 text-foreground/70">
                    <a href="https://github.com/sudarshanghodke25-coder" target="_blank" rel="noreferrer" className="hover:text-white hover:scale-110 transition-all p-2 rounded-full hover:bg-white/10 shadow-[0_0_0_rgba(255,255,255,0)] hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                        <Github className="w-5 h-5" />
                    </a>
                    <a href="https://www.linkedin.com/in/sudarshan-ghodke-a211a2378/" target="_blank" rel="noreferrer" className="hover:text-[#0077b5] hover:scale-110 transition-all p-2 rounded-full hover:bg-[#0077b5]/10 shadow-[0_0_0_rgba(0,119,181,0)] hover:shadow-[0_0_15px_rgba(0,119,181,0.3)]">
                        <Linkedin className="w-5 h-5" />
                    </a>
                    <a href="https://www.instagram.com/darshan_ghodke_?igsh=NXU2bDQyN2J0a20y" target="_blank" rel="noreferrer" className="hover:text-[#E1306C] hover:scale-110 transition-all p-2 rounded-full hover:bg-[#E1306C]/10 shadow-[0_0_0_rgba(225,48,108,0)] hover:shadow-[0_0_15px_rgba(225,48,108,0.3)]">
                        <Instagram className="w-5 h-5" />
                    </a>
                    <a href="mailto:sudarshanghodke25@gmail.com" className="hover:text-primary-glow hover:scale-110 transition-all p-2 rounded-full hover:bg-primary-glow/10 shadow-[0_0_0_rgba(14,165,233,0)] hover:shadow-[0_0_15px_rgba(14,165,233,0.3)]">
                        <Mail className="w-5 h-5" />
                    </a>
                </div>
            </div>
        </footer>
    );
}
