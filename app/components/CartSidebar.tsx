'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartSidebarProps {
    onCheckout: () => void;
    hideHeader?: boolean;
}

export default function CartSidebar({ onCheckout, hideHeader }: CartSidebarProps) {
    const { items, updateQuantity, removeItem, total } = useCart();

    return (
        <div id="cart" className="w-full flex md:flex-col flex-col gap-4 h-full">
            {/* Header */}
            {!hideHeader && (
                <div className="flex items-center justify-between pb-5 border-b border-white/10 relative">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                            <ShoppingBag size={20} className="text-orange-500" />
                        </div>
                        <h2 className="text-white font-black tracking-wider text-xl uppercase">Корзина</h2>
                    </div>
                    <span className="text-orange-500/70 font-bold text-xs tracking-widest">{items.length} ПОЗИЦИИ</span>

                    {/* Glowing underline */}
                    <div className="absolute bottom-0 left-0 h-px w-3/4 bg-gradient-to-r from-orange-500/50 to-transparent" />
                </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto space-y-3 scrollbar-thin pr-2 -mr-2">
                <AnimatePresence mode="popLayout">
                    {items.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4 }}
                            className="flex flex-col items-center justify-center h-[50vh] min-h-[300px] text-center"
                        >
                            <div className="relative mb-6">
                                <div className="absolute inset-0 bg-orange-500/20 rounded-full blur-2xl" />
                                <div className="relative w-24 h-24 rounded-full border-2 border-white/10 flex items-center justify-center bg-zinc-900/50">
                                    <ShoppingBag size={40} className="text-white/20" strokeWidth={1} />
                                </div>
                            </div>
                            <p className="text-white font-bold text-lg tracking-widest uppercase mb-2">Корзина пуста</p>
                            <p className="text-white/40 text-sm max-w-[200px] leading-relaxed">
                                Перейдите в меню, чтобы добавить любимые блюда
                            </p>
                        </motion.div>
                    ) : (
                        items.map((item, i) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -50, scale: 0.9 }}
                                transition={{ duration: 0.4, type: 'spring', bounce: 0, delay: i * 0.05 }}
                                className="group flex items-center justify-between gap-3 bg-white/5 backdrop-blur-md border border-white/5 rounded-2xl p-4 transition-all duration-300 hover:border-orange-500/30 hover:bg-white/10"
                            >
                                <div className="flex-1 min-w-0 pr-2">
                                    <p className="text-white text-sm font-bold truncate tracking-wide">{item.name}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <p className="text-white/40 text-[11px] font-medium tracking-wider">
                                            {item.price.toLocaleString('ru-KZ')} ₸
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-3 bg-black/40 rounded-full p-1 border border-white/5">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="w-7 h-7 rounded-full flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-colors"
                                    >
                                        {item.quantity === 1 ? <Trash2 size={13} className="text-red-400" /> : <Minus size={13} />}
                                    </button>
                                    <span className="text-white font-black text-sm w-4 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="w-7 h-7 rounded-full bg-orange-600 flex items-center justify-center text-white hover:bg-orange-500 transition-colors shadow-[0_0_10px_rgba(234,88,12,0.5)]"
                                    >
                                        <Plus size={13} strokeWidth={3} />
                                    </button>
                                </div>

                                <div className="text-right min-w-[70px]">
                                    <p className="text-white font-black text-base flex flex-col">
                                        <span>{(item.price * item.quantity).toLocaleString('ru-KZ')}</span>
                                        <span className="text-orange-500 font-bold text-[10px] -mt-1 tracking-widest uppercase">KZT</span>
                                    </p>
                                </div>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* Footer */}
            <AnimatePresence>
                {items.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        className="pt-6 border-t border-white/10"
                    >
                        <div className="flex items-center justify-between mb-6 px-1">
                            <span className="text-white/50 text-xs font-bold tracking-widest uppercase">Итого к оплате:</span>
                            <div className="flex items-baseline gap-1">
                                <span className="text-white font-black text-3xl tracking-tighter">
                                    {total.toLocaleString('ru-KZ')}
                                </span>
                                <span className="text-orange-500 font-bold text-sm">₸</span>
                            </div>
                        </div>

                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={onCheckout}
                            className="group relative w-full py-4 lg:py-5 bg-gradient-to-r from-orange-600 to-red-600 text-white font-bold tracking-[0.2em] uppercase text-[13px] rounded-2xl overflow-hidden shadow-[0_0_30px_rgba(234,88,12,0.3)] hover:shadow-[0_0_40px_rgba(234,88,12,0.5)] transition-shadow"
                        >
                            {/* Shimmer */}
                            <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-shimmer" />
                            <span className="relative z-10 flex items-center justify-center gap-2">
                                Оформить заказ
                                <motion.span
                                    initial={{ x: 0 }}
                                    animate={{ x: [0, 5, 0] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                >
                                    →
                                </motion.span>
                            </span>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
