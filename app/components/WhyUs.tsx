'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Leaf, Clock, Shield, Star, Truck, Heart } from 'lucide-react';

const reasons = [
    { icon: Leaf, title: 'Свежие ингредиенты', desc: 'Мясо и овощи поставляются ежедневно от проверенных фермерских хозяйств.' },
    { icon: Star, title: 'Мастера своего дела', desc: 'Наши шеф-повара переняли рецептуру в Стамбуле и имеют многолетний опыт.' },
    { icon: Truck, title: 'Быстрая доставка', desc: 'Доставляем горячим в течение 45 минут в пределах города. Бесплатно от 5000 ₸.' },
    { icon: Clock, title: 'Всегда вовремя', desc: 'Работаем ежедневно с 10:00 до 23:00, чтобы лучший стрит-фуд был всегда под рукой.' },
    { icon: Shield, title: 'Качество гарантировано', desc: 'Строгий контроль качества на всех этапах: от маринада до обжарки на вертеле.' },
    { icon: Heart, title: 'Любовь в каждом кусочке', desc: 'Мы вкладываем душу в наши соусы и фирменный лаваш. Это чувствуется сразу.' },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
};

export default function WhyUs() {
    return (
        <section id="about" className="relative bg-zinc-950 py-32 overflow-hidden">
            {/* Ambient Background Glows */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-orange-600/5 rounded-full blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-red-600/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7 }}
                    className="text-center mb-24 flex flex-col items-center"
                >
                    <span className="flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-500 text-xs tracking-[0.4em] uppercase font-bold mb-6">
                        Преимущества
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-5xl font-black text-white tracking-tight">
                        ПОЧЕМУ ВЫБИРАЮТ <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">НАС</span>
                    </h2>
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
                >
                    {reasons.map((reason, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className="group relative p-8 sm:p-10 bg-white/5 backdrop-blur-md border border-white/5 rounded-[2rem] overflow-hidden transition-all duration-500 hover:border-orange-500/40 hover:bg-white/10 hover:-translate-y-2 hover:shadow-[0_20px_40px_-20px_rgba(249,115,22,0.2)]"
                        >
                            {/* Hover light effect inside the card */}
                            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                            <div className="relative z-10">
                                <div className="w-16 h-16 rounded-2xl bg-orange-600/10 border border-orange-500/20 flex items-center justify-center mb-8 group-hover:bg-gradient-to-br group-hover:from-orange-500 group-hover:to-red-500 group-hover:border-transparent transition-all duration-500 shadow-inner group-hover:shadow-[0_0_20px_rgba(249,115,22,0.4)] transform group-hover:scale-110">
                                    <reason.icon size={28} className="text-orange-500 group-hover:text-white transition-colors duration-500" />
                                </div>
                                <h3 className="text-white font-bold text-xl sm:text-2xl mb-4 group-hover:text-orange-400 transition-colors duration-300">{reason.title}</h3>
                                <p className="text-white/50 leading-relaxed text-sm sm:text-base font-light">{reason.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
