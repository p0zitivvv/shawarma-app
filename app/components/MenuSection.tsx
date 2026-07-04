'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Transition, Variants } from 'framer-motion';
import Image from 'next/image';
import { menuItems, categories } from '../data/menu';
import type { CategoryId } from '../data/menu';
import { useCart } from '../context/CartContext';

function DrinkIcon() {
    return (
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/30">
            <path d="M8 2h8l-1 7H9L8 2z" />
            <path d="M9 9c0 0-1 2-1 5a4 4 0 0 0 8 0c0-3-1-5-1-5" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="9" y1="22" x2="15" y2="22" />
        </svg>
    );
}

function BentoIcon() {
    return (
        <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/30">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <line x1="12" y1="10" x2="12" y2="19" />
        </svg>
    );
}

const revealTransition: Transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] };

function useScrollReveal() {
    return {
        initial: { opacity: 0, y: 30 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: revealTransition,
    };
}

const drinkColors = [
    'from-zinc-900 to-zinc-800',
    'from-emerald-950 to-emerald-900',
    'from-orange-950 to-orange-900',
    'from-blue-950 to-blue-900',
];

export default function MenuSection() {
    const [activeCategory, setActiveCategory] = useState<CategoryId>('rolls');
    const { addItem } = useCart();
    const [added, setAdded] = useState<Record<string, boolean>>({});
    const reveal = useScrollReveal();

    const filtered = menuItems.filter((item) => item.category === activeCategory);

    const handleAdd = (id: string) => {
        const item = menuItems.find((i) => i.id === id)!;
        addItem(item);
        setAdded((prev) => ({ ...prev, [id]: true }));
        setTimeout(() => setAdded((prev) => ({ ...prev, [id]: false })), 800);
    };

    return (
        <section id="menu" className="bg-black pt-24 pb-32">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Section header */}
                <motion.div {...reveal} className="text-center mb-16">
                    <span className="text-orange-500 text-xs tracking-[0.4em] uppercase font-semibold">Наше</span>
                    <h2 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4">Меню</h2>
                    <div className="w-16 h-px bg-orange-600 mx-auto" />
                </motion.div>

                {/* Category tabs */}
                <motion.div {...reveal} className="flex gap-2 md:gap-4 justify-center flex-wrap mb-14">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`relative px-5 py-2.5 rounded-full text-sm font-semibold tracking-wider uppercase transition-all duration-300 ${activeCategory === cat.id
                                ? 'text-white'
                                : 'text-white/40 hover:text-white/70'
                                }`}
                        >
                            {activeCategory === cat.id && (
                                <motion.div
                                    layoutId="category-pill"
                                    className="absolute inset-0 bg-orange-600 rounded-full"
                                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{cat.label}</span>
                        </button>
                    ))}
                </motion.div>

                {/* Menu grid */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.4 }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                    >
                        {filtered.map((item, i) => {
                            const isDrink = item.category === 'drinks';
                            const drinkGrad = drinkColors[i % drinkColors.length];
                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.07, duration: 0.5 }}
                                    className="group relative bg-zinc-900/70 backdrop-blur-sm border border-white/5 rounded-2xl overflow-hidden hover:border-orange-600/30 hover:shadow-[0_0_40px_rgba(234,88,12,0.1)] transition-all duration-500"
                                >
                                    {/* Image */}
                                    <div className="relative h-48 overflow-hidden">
                                        {isDrink || !item.image ? (
                                            <div className={`w-full h-full bg-gradient-to-br ${drinkGrad} flex items-center justify-center`}>
                                                {item.category === 'drinks' ? <DrinkIcon /> : <BentoIcon />}
                                            </div>
                                        ) : (
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        )}
                                        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
                                    </div>

                                    {/* Content */}
                                    <div className="p-5">
                                        <h3 className="text-white font-bold text-lg mb-1 leading-tight">{item.name}</h3>
                                        <p className="text-white/40 text-sm mb-3 leading-relaxed line-clamp-2">{item.description}</p>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-white/30 text-xs mb-0.5">{item.weight}</p>
                                                <p className="text-white font-bold text-xl">
                                                    {item.price.toLocaleString('ru-KZ')} <span className="text-orange-500 text-base">₸</span>
                                                </p>
                                            </div>
                                            <motion.button
                                                onClick={() => handleAdd(item.id)}
                                                whileTap={{ scale: 0.85 }}
                                                className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-lg transition-all duration-300 shadow-lg ${added[item.id]
                                                    ? 'bg-green-600 scale-110'
                                                    : 'bg-orange-600 hover:bg-orange-500 hover:shadow-orange-500/50 hover:shadow-xl hover:scale-110'
                                                    }`}
                                            >
                                                <span className={`transition-all duration-200 ${added[item.id] ? 'rotate-45' : ''}`}>
                                                    +
                                                </span>
                                            </motion.button>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>
            </div>
        </section>
    );
}
