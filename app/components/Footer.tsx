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

const WHATSAPP_NUMBER = '77081042366';
const INSTAGRAM = 'street.doner.kz';

export default function Footer() {
    return (
        <footer className="bg-black border-t border-white/5 py-16">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                    {/* Logo */}
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-orange-600 rounded-full flex items-center justify-center">
                            <span className="text-white font-black text-lg">鮨</span>
                        </div>
                        <div>
                            <p className="font-black text-xl tracking-widest uppercase text-white">STREET DÖNER</p>
                            <p className="text-white/30 text-xs">турецкая кухня в вашем городе</p>
                        </div>
                    </div>

                    {/* Social links */}
                    <div className="flex items-center gap-4">
                        <a
                            href={`https://wa.me/${WHATSAPP_NUMBER}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center hover:bg-[#25D366]/20 hover:border-[#25D366]/50 transition-all group"
                        >
                            <MessageCircle size={20} className="text-[#25D366]/60 group-hover:text-[#25D366]" />
                        </a>
                        <a
                            href={`https://instagram.com/${INSTAGRAM}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="w-12 h-12 rounded-full bg-pink-600/10 border border-pink-600/20 flex items-center justify-center hover:bg-pink-600/20 hover:border-pink-600/50 transition-all group"
                        >
                            <InstagramIcon className="text-pink-500/60 group-hover:text-pink-500" />
                        </a>
                    </div>

                    <div className="text-center md:text-right">
                        <p className="text-white/20 text-xs">© {new Date().getFullYear()} Street Döner. Все права защищены.</p>
                        <p className="text-white/10 text-xs mt-1">Сделано с ❤️ для гурманов</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
