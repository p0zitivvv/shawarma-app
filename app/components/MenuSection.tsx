'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Transition } from 'framer-motion';
import Image from 'next/image';
import { menuItems, categories } from '../data/menu';
import type { CategoryId } from '../data/menu';
import { useCart } from '../context/CartContext';
import { Plus, Check } from 'lucide-react';

/* ─── Custom Icons ─── */
function DrinkIcon() {
    return (
        <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2" className="text-white/20">
            <path d="M8 2h8l-1 7H9L8 2z" />
            <path d="M9 9c0 0-1 2-1 5a4 4 0 0 0 8 0c0-3-1-5-1-5" />
            <line x1="12" y1="18" x2="12" y2="22" />
            <line x1="9" y1="22" x2="15" y2="22" />
        </svg>
    );
}

// Replaced BentoIcon with a generic Food/Shawarma/Wrap icon
function WrapIcon() {
    return (
        <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="text-white/20">
            <path d="M5.5 14c-1.5-1.5-1.5-4 0-5.5s4-1.5 5.5 0l5 5c1.5 1.5 1.5 4 0 5.5s-4 1.5-5.5 0l-5-5z" />
            <path d="M12 7l4-4M13.5 8.5l3.5-3.5M16 11l4-4" />
        </svg>
    );
}

const revealTransition: Transition = { duration: 0.6, ease: [0.22, 1, 0.36, 1] };

function useScrollReveal() {
    return {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, margin: '-50px' },
        transition: revealTransition,
    };
}

const drinkStyles = [
    'from-neutral-900 via-neutral-800 to-neutral-950',
    'from-stone-900 via-stone-800 to-stone-950',
    'from-zinc-900 via-zinc-800 to-zinc-950',
];

export default function MenuSection() {
    const [activeCategory, setActiveCategory] = useState<CategoryId>('rolls'); // Note: 'rolls' keeps the logic happy if it's the data structure
    const { addItem } = useCart();
    const [added, setAdded] = useState<Record<string, boolean>>({});
    const reveal = useScrollReveal();

    const filtered = menuItems.filter((item) => item.category === activeCategory);

    const handleAdd = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        const item = menuItems.find((i) => i.id === id)!;
        addItem(item);
        setAdded((prev) => ({ ...prev, [id]: true }));
        setTimeout(() => setAdded((prev) => ({ ...prev, [id]: false })), 1000);
    };

    return (
        <section id="menu" className="relative bg-black pt-28 pb-32 overflow-hidden">
            {/* Subtle atmospheric glow for the section */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-orange-600/5 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-red-600/5 rounded-full blur-[100px] pointer-events-none" />

            <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-10">
                {/* ─── Section Header ─── */}
                <motion.div {...reveal} className="text-center mb-16 flex flex-col items-center">
                    <span className="flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-500 text-xs tracking-[0.4em] uppercase font-bold mb-4">
                        Меню
                    </span>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight">
                        ВЫБЕРИ <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">СВОЙ ВКУС</span>
                    </h2>
                </motion.div>

                {/* ─── Category Tabs ─── */}
                <motion.div {...reveal} className="flex gap-2 sm:gap-4 justify-start sm:justify-center overflow-x-auto pb-4 sm:pb-0 mb-14 no-scrollbar -mx-5 px-5 sm:mx-0 sm:px-0">
                    {categories.map((cat) => (
                        <button
                            key={cat.id}
                            onClick={() => setActiveCategory(cat.id)}
                            className={`relative whitespace-nowrap px-6 py-3 rounded-full text-xs sm:text-sm font-bold tracking-[0.1em] uppercase transition-all duration-500 flex-shrink-0 ${activeCategory === cat.id
                                ? 'text-white shadow-[0_0_20px_rgba(249,115,22,0.3)]'
                                : 'text-white/40 hover:text-white/80 bg-white/5 border border-white/5 hover:border-white/10'
                                }`}
                        >
                            {activeCategory === cat.id && (
                                <motion.div
                                    layoutId="category-active-pill"
                                    className="absolute inset-0 bg-gradient-to-r from-orange-600 to-red-600 rounded-full"
                                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                />
                            )}
                            <span className="relative z-10">{cat.label}</span>
                        </button>
                    ))}
                </motion.div>

                {/* ─── Menu Grid ─── */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeCategory}
                        initial={{ opacity: 0, scale: 0.98, y: 10 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.98, y: -10 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8"
                    >
                        {filtered.map((item, i) => {
                            const isDrink = item.category === 'drinks';
                            const drinkGrad = drinkStyles[i % drinkStyles.length];
                            const isAdded = added[item.id];

                            return (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05, duration: 0.5, ease: 'easeOut' }}
                                    className="group flex flex-col relative bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl overflow-hidden transition-all duration-500 hover:border-orange-500/40 hover:shadow-[0_10px_40px_-10px_rgba(249,115,22,0.2)] hover:-translate-y-1"
                                >
                                    {/* Image Wrapper */}
                                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-neutral-900 border-b border-white/10">
                                        {isDrink || !item.image ? (
                                            <div className={`w-full h-full bg-gradient-to-br ${drinkGrad} flex items-center justify-center`}>
                                                {item.category === 'drinks' ? <DrinkIcon /> : <WrapIcon />}
                                            </div>
                                        ) : (
                                            <Image
                                                src={item.image}
                                                alt={item.name}
                                                fill
                                                className="object-cover transition-transform duration-700 ease-in-out group-hover:scale-110"
                                            />
                                        )}
                                        {/* Image Vignette Overlay */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-80" />

                                        {/* Weight Tag on Image */}
                                        <div className="absolute bottom-3 left-4 px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-white/80 text-[10px] sm:text-xs font-semibold tracking-wider">
                                            {item.weight}
                                        </div>
                                    </div>

                                    {/* Card Content */}
                                    <div className="p-5 sm:p-6 flex flex-col flex-grow">
                                        <h3 className="text-white font-bold text-lg sm:text-xl mb-2 leading-tight group-hover:text-orange-400 transition-colors">
                                            {item.name}
                                        </h3>

                                        <p className="text-white/50 text-xs sm:text-sm mb-6 leading-relaxed flex-grow">
                                            {item.description}
                                        </p>

                                        <div className="flex items-center justify-between mt-auto">
                                            <div className="flex flex-col">
                                                <span className="text-white/40 text-[10px] font-bold tracking-[0.2em] uppercase mb-0.5">Цена</span>
                                                <div className="flex items-baseline gap-1">
                                                    <span className="text-white font-black text-2xl tracking-tight">
                                                        {item.price.toLocaleString('ru-KZ')}
                                                    </span>
                                                    <span className="text-orange-500 font-bold text-sm">₸</span>
                                                </div>
                                            </div>

                                            {/* Add to Cart Button */}
                                            <motion.button
                                                onClick={(e) => handleAdd(item.id, e)}
                                                whileHover={{ scale: isAdded ? 1 : 1.05 }}
                                                whileTap={{ scale: 0.95 }}
                                                className={`relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 overflow-hidden shadow-lg ${isAdded
                                                    ? 'bg-emerald-500 text-white shadow-emerald-500/20'
                                                    : 'bg-white/10 hover:bg-gradient-to-tr hover:from-orange-600 hover:to-red-500 text-white border border-white/20 hover:border-transparent'
                                                    }`}
                                                aria-label={isAdded ? "Добавлено" : "Добавить в заказ"}
                                            >
                                                {/* Button Hover Glow */}
                                                {!isAdded && (
                                                    <div className="absolute inset-0 bg-white/20 opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                                                )}

                                                <AnimatePresence mode="wait">
                                                    {isAdded ? (
                                                        <motion.div
                                                            key="check"
                                                            initial={{ scale: 0.5, opacity: 0, rotate: -45 }}
                                                            animate={{ scale: 1, opacity: 1, rotate: 0 }}
                                                            exit={{ scale: 0.5, opacity: 0 }}
                                                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                                                        >
                                                            <Check size={22} strokeWidth={3} />
                                                        </motion.div>
                                                    ) : (
                                                        <motion.div
                                                            key="plus"
                                                            initial={{ scale: 0.5, opacity: 0 }}
                                                            animate={{ scale: 1, opacity: 1 }}
                                                            exit={{ scale: 0.5, opacity: 0, rotate: 90 }}
                                                        >
                                                            <Plus size={22} strokeWidth={2.5} />
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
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
