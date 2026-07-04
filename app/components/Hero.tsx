'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
            {/* Background image */}
            <div className="absolute inset-0">
                <Image
                    src="/hero.jpg"
                    alt="Premium Street Food"
                    fill
                    className="object-cover opacity-50"
                    priority
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
            </div>

            {/* Decorative red line */}
            <motion.div
                className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-32 bg-gradient-to-b from-transparent to-orange-600"
                initial={{ scaleY: 0, opacity: 0 }}
                animate={{ scaleY: 1, opacity: 1 }}
                transition={{ delay: 0.8, duration: 1 }}
            />

            {/* Content */}
            <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="mb-6"
                >
                    <span className="text-orange-500 text-sm tracking-[0.4em] uppercase font-semibold">
                        турецкая кухня
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                    className="text-6xl md:text-8xl lg:text-9xl font-black text-white tracking-tight mb-6"
                >
                    SAKURA
                    <span className="block text-orange-600">SHAWARMA</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7, duration: 0.8 }}
                    className="text-white/60 text-lg md:text-xl mb-12 max-w-xl mx-auto leading-relaxed tracking-wide"
                >
                    Искусство японской кухни — в каждом роллe. Свежие ингредиенты, безупречный вкус.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                    className="flex flex-col sm:flex-row gap-4 justify-center items-center"
                >
                    <a
                        href="#menu"
                        className="group relative px-10 py-4 bg-orange-600 text-white font-bold tracking-widest uppercase text-sm rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(234,88,12,0.5)] hover:scale-105"
                    >
                        <span className="relative z-10">Заказать</span>
                        <div className="absolute inset-0 bg-orange-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    </a>
                    <a
                        href="#menu"
                        className="px-10 py-4 border border-white/20 text-white/70 hover:text-white hover:border-white/50 font-semibold tracking-widest uppercase text-sm rounded-full transition-all duration-300"
                    >
                        Смотреть меню
                    </a>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
            >
                <span className="text-white/30 text-xs tracking-widest uppercase">Прокрути</span>
                <motion.div
                    className="w-px h-12 bg-gradient-to-b from-white/30 to-transparent"
                    animate={{ scaleY: [1, 0.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                />
            </motion.div>
        </section>
    );
}
