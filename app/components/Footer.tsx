'use client';

import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

function InstagramIcon({ className }: { className?: string }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    );
}

function FlameIcon({ className }: { className?: string }) {
    return (
        <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
        </svg>
    );
}

const WHATSAPP_NUMBER = '77081042366';
const INSTAGRAM = 'street.doner.kz';

export default function Footer() {
    return (
        <footer className="relative bg-black border-t border-white/10 py-16 overflow-hidden">
            {/* Subtle glow border at the top of the footer */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-10">

                    {/* Logo Section */}
                    <div className="flex flex-col items-center md:items-start gap-2">
                        <div className="flex items-center gap-3 group cursor-pointer">
                            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.4)] group-hover:scale-105 transition-transform">
                                <FlameIcon className="text-white" />
                            </div>
                            <div>
                                <p className="font-black text-2xl tracking-[0.1em] uppercase text-white leading-none mb-1">STREET DÖNER</p>
                                <p className="text-orange-500/80 text-[10px] font-bold tracking-[0.3em] uppercase">ТУРЕЦКИЙ СТРИТ-ФУД</p>
                            </div>
                        </div>
                    </div>

                    {/* Social Links */}
                    <div className="flex items-center gap-4">
                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 hover:border-[#25D366]/50 transition-all duration-300"
                            aria-label="Написать в WhatsApp"
                        >
                            <div className="absolute inset-0 bg-[#25D366]/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
                            <MessageCircle size={22} className="text-white/50 group-hover:text-[#25D366] transition-colors relative z-10" />
                        </a>

                        <a
                            href={`https://instagram.com/${INSTAGRAM}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative flex items-center justify-center w-14 h-14 rounded-2xl bg-white/5 border border-white/10 hover:border-pink-500/50 transition-all duration-300"
                            aria-label="Перейти в Instagram"
                        >
                            <div className="absolute inset-0 bg-pink-500/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity blur-md" />
                            <InstagramIcon className="text-white/50 group-hover:text-pink-500 transition-colors relative z-10" />
                        </a>
                    </div>

                    {/* Copyright & Sign */}
                    <div className="text-center md:text-right flex flex-col items-center md:items-end">
                        <p className="text-white/40 text-xs font-medium tracking-wide">© {new Date().getFullYear()} Street Döner. Все права защищены.</p>
                        <p className="text-white/20 text-[10px] font-bold tracking-[0.2em] uppercase mt-2 border border-white/10 rounded-full px-3 py-1 bg-white/5">
                            Создано с 🔥 для гурманов
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
