'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { ChevronDown, ArrowRight } from 'lucide-react';

export default function Hero() {
    const ref = useRef(null);
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end start'],
    });

    // Parallax effects
    const backgroundY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
    const textY = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

    return (
        <section ref={ref} className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden bg-black">
            {/* ─── Background with Parallax ─── */}
            <motion.div
                style={{ y: backgroundY }}
                className="absolute inset-0 z-0"
            >
                <div className="absolute inset-0 bg-black/60 z-10" />
                <Image
                    src="/hero.jpg"
                    alt="Premium Turkish Street Food"
                    fill
                    className="object-cover opacity-60 scale-105"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-transparent to-black z-10" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-black/80 z-10" />
            </motion.div>

            {/* ─── Decorative Glowing Orbs for Warm Aesthetics ─── */}
            <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] max-w-lg max-h-lg bg-orange-600/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none z-0" />
            <div className="absolute bottom-1/4 right-1/4 w-[30vw] h-[30vw] max-w-md max-h-md bg-red-600/15 rounded-full blur-[100px] mix-blend-screen pointer-events-none z-0" />

            {/* ─── Content ─── */}
            <motion.div
                style={{ y: textY, opacity }}
                className="relative z-10 text-center px-5 sm:px-6 max-w-5xl mx-auto flex flex-col items-center pt-20"
            >
                {/* Eyebrow Label */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="mb-8"
                >
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 backdrop-blur-md">
                        <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                        <span className="text-orange-400 text-xs sm:text-sm tracking-[0.3em] uppercase font-bold">
                            Премиальная турецкая кухня
                        </span>
                    </span>
                </motion.div>

                {/* Main Heading */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                    className="text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-black text-white tracking-tight mb-6 leading-[0.9]"
                >
                    STREET
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 bg-[length:200%_auto] animate-gradient">
                        DÖNER
                    </span>
                </motion.h1>

                {/* Subtitle (Fixed copy) */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="text-white/70 text-base sm:text-lg md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed tracking-wide font-light"
                >
                    Настоящий вкус стамбульского стрит-фуда. <br className="hidden sm:block" />
                    <span className="text-white font-medium">Свежее мясо, фирменные соусы и хрустящий лаваш.</span>
                </motion.p>

                {/* CTA Buttons */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto"
                >
                    <motion.a
                        href="#menu"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative flex items-center justify-center gap-3 px-10 py-4 lg:py-5 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold tracking-widest uppercase text-sm rounded-full overflow-hidden transition-shadow shadow-[0_0_40px_rgba(234,88,12,0.4)] hover:shadow-[0_0_60px_rgba(234,88,12,0.6)]"
                    >
                        {/* Shimmer effect */}
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-shimmer" />
                        <span className="relative z-10">Сделать заказ</span>
                        <ArrowRight className="w-5 h-5 relative z-10 transition-transform group-hover:translate-x-1" />
                    </motion.a>

                    <motion.a
                        href="#menu"
                        whileHover={{ scale: 1.05, backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
                        whileTap={{ scale: 0.95 }}
                        className="flex items-center justify-center px-10 py-4 lg:py-5 bg-white/5 backdrop-blur-md border border-white/10 text-white font-bold tracking-widest uppercase text-sm rounded-full transition-colors"
                    >
                        Меню
                    </motion.a>
                </motion.div>
            </motion.div>

            {/* ─── Scroll Indicator ─── */}
            <motion.div
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 1, ease: 'easeOut' }}
            >
                <span className="text-white/40 text-[10px] tracking-[0.3em] uppercase font-medium">
                    Листайте вниз
                </span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-8 h-12 rounded-full border-2 border-white/20 flex justify-center pt-2"
                >
                    <motion.div
                        className="w-1 h-3 bg-orange-500 rounded-full"
                        animate={{ height: [12, 4, 12], y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    />
                </motion.div>
            </motion.div>
        </section>
    );
}
