'use client';

import { motion } from 'framer-motion';
import type { Variants } from 'framer-motion';
import { Leaf, Clock, Shield, Star, Truck, Heart } from 'lucide-react';

const reasons = [
    { icon: Leaf, title: 'Свежие ингредиенты', desc: 'Рыба и морепродукты поставляются ежедневно от проверенных поставщиков.' },
    { icon: Star, title: 'Мастера своего дела', desc: 'Наши шеф-повара прошли обучение в Японии и имеют многолетний опыт.' },
    { icon: Truck, title: 'Быстрая доставка', desc: 'Доставляем в течение 60 минут в пределах города. Бесплатно от 5000 ₸.' },
    { icon: Clock, title: 'Всегда вовремя', desc: 'Работаем ежедневно с 10:00 до 23:00, чтобы шаурму были всегда под рукой.' },
    { icon: Shield, title: 'Качество гарантировано', desc: 'Строгий контроль качества на всех этапах приготовления.' },
    { icon: Heart, title: 'Любовь в каждом роллe', desc: 'Мы вкладываем душу в каждое блюдо. Это чувствуется с первого укуса.' },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};

export default function WhyUs() {
    return (
        <section id="about" className="bg-zinc-950 py-28">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-20"
                >
                    <span className="text-orange-500 text-xs tracking-[0.4em] uppercase font-semibold">Наши преимущества</span>
                    <h2 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4">Почему выбирают нас</h2>
                    <div className="w-16 h-px bg-orange-600 mx-auto" />
                </motion.div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                >
                    {reasons.map((reason, i) => (
                        <motion.div
                            key={i}
                            variants={itemVariants}
                            className="group p-8 bg-white/3 border border-white/5 rounded-2xl hover:border-orange-600/30 hover:bg-orange-600/5 transition-all duration-500"
                        >
                            <div className="w-14 h-14 rounded-xl bg-orange-600/10 border border-orange-600/20 flex items-center justify-center mb-6 group-hover:bg-orange-600 group-hover:border-orange-600 transition-all duration-500">
                                <reason.icon size={24} className="text-orange-500 group-hover:text-white transition-colors duration-500" />
                            </div>
                            <h3 className="text-white font-bold text-xl mb-3">{reason.title}</h3>
                            <p className="text-white/40 leading-relaxed text-sm">{reason.desc}</p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
