'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';
import { useCart } from '../context/CartContext';

/* ─── SVG Logo Icon (flame / doner) ─── */
function LogoIcon({ className = '' }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 32 32"
            fill="none"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            {/* Stylized flame / kebab shape */}
            <circle cx="16" cy="16" r="14" fill="url(#logoGrad)" />
            <path
                d="M16 6c0 0-6 5-6 11a6 6 0 0 0 12 0c0-6-6-11-6-11z"
                fill="#fff"
                fillOpacity="0.9"
            />
            <path
                d="M16 12c0 0-3 2.5-3 5.5a3 3 0 0 0 6 0c0-3-3-5.5-3-5.5z"
                fill="url(#logoGradInner)"
            />
            <defs>
                <linearGradient id="logoGrad" x1="4" y1="4" x2="28" y2="28">
                    <stop stopColor="#f97316" />
                    <stop offset="1" stopColor="#dc2626" />
                </linearGradient>
                <linearGradient id="logoGradInner" x1="13" y1="12" x2="19" y2="20">
                    <stop stopColor="#f97316" />
                    <stop offset="1" stopColor="#ea580c" />
                </linearGradient>
            </defs>
        </svg>
    );
}

/* ─── Animated nav link with underline ─── */
function NavLink({ href, label, onClick }: { href: string; label: string; onClick?: () => void }) {
    return (
        <motion.a
            href={href}
            onClick={onClick}
            className="relative text-[13px] text-white/50 hover:text-white tracking-[0.2em] uppercase transition-colors duration-300 font-medium py-2 cursor-pointer group"
            whileHover="hover"
        >
            {label}
            <motion.span
                className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-orange-500 to-amber-400 rounded-full"
                initial={{ width: 0 }}
                variants={{
                    hover: { width: '100%' },
                }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
        </motion.a>
    );
}

/* ─── Header ─── */
export default function Header() {
    const { totalItems } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    // Lock body scroll when mobile menu is open
    useEffect(() => {
        if (menuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [menuOpen]);

    const navLinks = [
        { href: '#menu', label: 'Меню' },
        { href: '#about', label: 'О нас' },
        { href: '#delivery', label: 'Доставка' },
        { href: '#contacts', label: 'Контакты' },
    ];

    return (
        <>
            <motion.header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${scrolled
                    ? 'bg-black/80 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.5)]'
                    : 'bg-transparent'
                    }`}
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
                {/* Subtle border on scroll */}
                <motion.div
                    className="absolute bottom-0 left-0 right-0 h-px"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: scrolled ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                >
                    <div className="w-full h-full bg-gradient-to-r from-transparent via-orange-500/30 to-transparent" />
                </motion.div>

                <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
                    <div className="flex items-center justify-between h-[72px]">
                        {/* Logo */}
                        <motion.a
                            href="#"
                            className="flex items-center gap-3 group cursor-pointer"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        >
                            <motion.div
                                className="relative"
                                whileHover={{ rotate: [0, -8, 8, 0] }}
                                transition={{ duration: 0.6, ease: 'easeInOut' }}
                            >
                                <LogoIcon className="w-9 h-9" />
                                {/* Glow behind logo */}
                                <div className="absolute inset-0 w-9 h-9 rounded-full bg-orange-500/20 blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </motion.div>
                            <div className="flex flex-col">
                                <span className="font-black text-[17px] sm:text-lg tracking-[0.15em] uppercase text-white leading-tight">
                                    Street Döner
                                </span>
                                <span className="text-[9px] tracking-[0.35em] uppercase text-orange-500/70 font-medium hidden sm:block">
                                    Премиум кухня
                                </span>
                            </div>
                        </motion.a>

                        {/* Desktop nav — staggered entrance */}
                        <nav className="hidden md:flex items-center gap-8 lg:gap-10">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: 0.3 + i * 0.08,
                                        ease: [0.22, 1, 0.36, 1],
                                    }}
                                >
                                    <NavLink href={link.href} label={link.label} />
                                </motion.div>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center gap-3">
                            {/* CTA button — desktop */}
                            <motion.a
                                href="#menu"
                                className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-orange-600 to-orange-500 hover:from-orange-500 hover:to-amber-500 text-white text-[13px] font-semibold tracking-wider uppercase rounded-full transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ duration: 0.5, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Заказать
                                <ChevronRight size={14} strokeWidth={2.5} />
                            </motion.a>

                            {/* Mobile menu toggle */}
                            <motion.button
                                className="md:hidden relative w-11 h-11 flex items-center justify-center text-white/70 hover:text-white rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 transition-all duration-300 cursor-pointer"
                                onClick={() => setMenuOpen(!menuOpen)}
                                whileTap={{ scale: 0.9 }}
                                aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
                            >
                                <AnimatePresence mode="wait">
                                    {menuOpen ? (
                                        <motion.div
                                            key="close"
                                            initial={{ rotate: -90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: 90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <X size={20} />
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="menu"
                                            initial={{ rotate: 90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: -90, opacity: 0 }}
                                            transition={{ duration: 0.2 }}
                                        >
                                            <Menu size={20} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        </div>
                    </div>
                </div>
            </motion.header>

            {/* ─── Mobile fullscreen overlay ─── */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        className="fixed inset-0 z-40 md:hidden"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                    >
                        {/* Backdrop */}
                        <motion.div
                            className="absolute inset-0 bg-black/95 backdrop-blur-2xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMenuOpen(false)}
                        />

                        {/* Content */}
                        <div className="relative flex flex-col justify-center items-center h-full px-8">
                            {/* Decorative background glow */}
                            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-64 h-64 bg-orange-600/10 rounded-full blur-[100px] pointer-events-none" />

                            {/* Nav links — staggered entrance */}
                            <nav className="flex flex-col items-center gap-2 w-full max-w-sm">
                                {navLinks.map((link, i) => (
                                    <motion.a
                                        key={link.href}
                                        href={link.href}
                                        onClick={() => setMenuOpen(false)}
                                        className="group relative w-full text-center py-5 text-2xl font-bold tracking-[0.15em] uppercase text-white/60 hover:text-white transition-colors duration-300 cursor-pointer"
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        transition={{
                                            duration: 0.4,
                                            delay: i * 0.08,
                                            ease: [0.22, 1, 0.36, 1],
                                        }}
                                    >
                                        <span className="relative z-10">{link.label}</span>
                                        {/* Hover background pill */}
                                        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-12 bg-white/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
                                    </motion.a>
                                ))}
                            </nav>

                            {/* CTA in mobile menu */}
                            <motion.a
                                href="#menu"
                                onClick={() => setMenuOpen(false)}
                                className="mt-10 flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-600 to-orange-500 text-white text-base font-bold tracking-wider uppercase rounded-full shadow-[0_0_30px_rgba(249,115,22,0.4)] cursor-pointer"
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{
                                    duration: 0.4,
                                    delay: navLinks.length * 0.08 + 0.1,
                                    ease: [0.22, 1, 0.36, 1],
                                }}
                                whileTap={{ scale: 0.95 }}
                            >
                                Заказать сейчас
                                <ChevronRight size={18} strokeWidth={2.5} />
                            </motion.a>

                            {/* Bottom tagline */}
                            <motion.p
                                className="absolute bottom-12 text-[11px] tracking-[0.3em] uppercase text-white/20 font-medium"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.5 }}
                            >
                                Премиум кухня • С 2024
                            </motion.p>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
