'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext';
import CartSidebar from './CartSidebar';

interface MobileCartProps {
    onCheckout: () => void;
}

export default function MobileCart({ onCheckout }: MobileCartProps) {
    const { totalItems } = useCart();
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            {/* Floating Action Button */}
            <AnimatePresence>
                {!isOpen && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0, opacity: 0, y: 20 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-6 right-6 z-40 bg-orange-600 text-white rounded-full p-4 shadow-[0_4px_30px_rgba(234,88,12,0.5)] flex items-center justify-center gap-2 hover:bg-orange-500 transition-colors"
                    >
                        <div className="relative">
                            <ShoppingBag size={24} />
                            <span className="absolute -top-2 -right-2 bg-white text-orange-600 text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full leading-none">
                                {totalItems}
                            </span>
                        </div>
                    </motion.button>
                )}
            </AnimatePresence>

            {/* Cart Modal */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 cursor-pointer"
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', bounce: 0, duration: 0.4 }}
                            className="fixed bottom-0 left-0 right-0 md:left-auto md:right-6 md:bottom-24 md:w-[400px] z-50 bg-zinc-950 md:rounded-3xl rounded-t-[2rem] border md:border-white/10 border-t border-white/10 flex flex-col max-h-[85vh] shadow-[0_0_50px_rgba(0,0,0,0.8)]"
                        >
                            <div className="flex justify-between items-center p-6 pb-2">
                                <h3 className="font-bold text-xl text-white">Корзина</h3>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white"
                                >
                                    <X size={18} />
                                </button>
                            </div>
                            <div className="overflow-y-auto px-6 pb-6 scrollbar-thin">
                                <CartSidebar
                                    onCheckout={() => {
                                        setIsOpen(false);
                                        onCheckout();
                                    }}
                                    hideHeader
                                />
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
