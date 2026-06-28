'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Header() {
    const { totalItems } = useCart();
    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handler);
        return () => window.removeEventListener('scroll', handler);
    }, []);

    const navLinks = [
        { href: '#menu', label: 'Меню' },
        { href: '#about', label: 'О нас' },
        { href: '#delivery', label: 'Доставка' },
        { href: '#contacts', label: 'Контакты' },
    ];

    return (
        <motion.header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-black/90 backdrop-blur-xl border-b border-white/5 shadow-2xl' : 'bg-transparent'
                }`}
            initial={{ y: -80 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 grid grid-cols-3 items-center h-18 py-4">
                {/* Logo */}
                <div className="flex justify-start">
                    <a href="#" className="flex items-center gap-3 group">
                        <div className="w-9 h-9 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <span className="text-white font-black text-base">鮨</span>
                        </div>
                        <span className="font-black text-xl tracking-widest uppercase text-white">SAKURA</span>
                    </a>
                </div>

                {/* Desktop nav */}
                <nav className="hidden md:flex justify-center items-center gap-10">
                    {navLinks.map((link) => (
                        <a
                            key={link.href}
                            href={link.href}
                            className="text-sm text-white/60 hover:text-white tracking-wider uppercase transition-colors duration-300 font-medium"
                        >
                            {link.label}
                        </a>
                    ))}
                </nav>

                {/* Cart button */}
                <div className="flex items-center justify-end gap-4">
                    <a href="#cart" className="relative group">
                        <div className="w-11 h-11 rounded-full border border-white/20 flex items-center justify-center group-hover:border-red-500 group-hover:bg-red-600/10 transition-all duration-300">
                            <ShoppingCart size={18} className="text-white/70 group-hover:text-white transition-colors" />
                        </div>
                        <AnimatePresence>
                            {totalItems > 0 && (
                                <motion.span
                                    key="badge"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    exit={{ scale: 0 }}
                                    className="absolute -top-1 -right-1 w-5 h-5 bg-red-600 rounded-full flex items-center justify-center text-white text-[10px] font-bold"
                                >
                                    {totalItems}
                                </motion.span>
                            )}
                        </AnimatePresence>
                    </a>

                    {/* Mobile menu toggle */}
                    <button
                        className="md:hidden w-10 h-10 flex items-center justify-center text-white/70 hover:text-white"
                        onClick={() => setMenuOpen(!menuOpen)}
                    >
                        {menuOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </div>
            </div>

            {/* Mobile dropdown */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-black/95 backdrop-blur-xl border-b border-white/10"
                    >
                        {navLinks.map((link) => (
                            <a
                                key={link.href}
                                href={link.href}
                                onClick={() => setMenuOpen(false)}
                                className="block px-6 py-4 text-white/60 hover:text-white border-b border-white/5 text-sm uppercase tracking-widest"
                            >
                                {link.label}
                            </a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
