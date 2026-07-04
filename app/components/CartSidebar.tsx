'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

interface CartSidebarProps {
    onCheckout: () => void;
    hideHeader?: boolean;
}

export default function CartSidebar({ onCheckout, hideHeader }: CartSidebarProps) {
    const { items, updateQuantity, removeItem, total } = useCart();

    return (
        <div id="cart" className="w-full flex md:flex-col flex-col gap-4">
            {/* Header */}
            {!hideHeader && (
                <div className="flex items-center justify-between pb-4 border-b border-white/10">
                    <div className="flex items-center gap-3">
                        <ShoppingBag size={20} className="text-orange-500" />
                        <h2 className="text-white font-bold text-lg">Корзина</h2>
                    </div>
                    <span className="text-white/40 text-sm">{items.length} позиции</span>
                </div>
            )}

            {/* Items */}
            <div className="flex-1 overflow-y-auto space-y-3 scrollbar-thin pr-1">
                <AnimatePresence>
                    {items.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-12"
                        >
                            <div className="flex justify-center mb-4 opacity-20">
                                <svg width="52" height="52" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.2">
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M7 12c0-2.8 2.2-5 5-5" />
                                    <circle cx="12" cy="12" r="2" />
                                    <path d="M15 9l1-2M17 12h2M15 15l1 2" />
                                </svg>
                            </div>
                            <p className="text-white/30 text-sm">Корзина пуста</p>
                            <p className="text-white/20 text-xs mt-1">Добавьте что-нибудь из меню</p>
                        </motion.div>
                    ) : (
                        items.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20, height: 0 }}
                                transition={{ duration: 0.3 }}
                                className="flex items-center gap-3 bg-white/5 rounded-xl p-3 group"
                            >
                                <div className="flex-1 min-w-0">
                                    <p className="text-white text-sm font-semibold truncate">{item.name}</p>
                                    <p className="text-white/40 text-xs">
                                        {item.price.toLocaleString('ru-KZ')} ₸ × {item.quantity}
                                    </p>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button
                                        onClick={() => updateQuantity(item.id, -1)}
                                        className="w-7 h-7 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/50 transition-all"
                                    >
                                        <Minus size={12} />
                                    </button>
                                    <span className="text-white font-bold text-sm w-5 text-center">{item.quantity}</span>
                                    <button
                                        onClick={() => updateQuantity(item.id, 1)}
                                        className="w-7 h-7 rounded-full bg-orange-600/20 border border-orange-600/30 flex items-center justify-center text-orange-400 hover:bg-orange-600 hover:text-white transition-all"
                                    >
                                        <Plus size={12} />
                                    </button>
                                </div>

                                <div className="text-right min-w-[60px]">
                                    <p className="text-white font-bold text-sm">
                                        {(item.price * item.quantity).toLocaleString('ru-KZ')}
                                    </p>
                                    <p className="text-white/30 text-xs">₸</p>
                                </div>

                                <button
                                    onClick={() => removeItem(item.id)}
                                    className="opacity-0 group-hover:opacity-100 text-white/30 hover:text-orange-500 transition-all"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </motion.div>
                        ))
                    )}
                </AnimatePresence>
            </div>

            {/* Footer */}
            <AnimatePresence>
                {items.length > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="pt-4 border-t border-white/10 space-y-4"
                    >
                        <div className="flex items-center justify-between">
                            <span className="text-white/60 font-medium">Итого:</span>
                            <span className="text-white font-black text-xl">
                                {total.toLocaleString('ru-KZ')} <span className="text-orange-500 text-base">₸</span>
                            </span>
                        </div>
                        <motion.button
                            whileTap={{ scale: 0.97 }}
                            onClick={onCheckout}
                            className="w-full py-4 bg-orange-600 hover:bg-orange-500 text-white font-bold tracking-widest uppercase text-sm rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(234,88,12,0.4)]"
                        >
                            Оформить заказ
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
