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
                {!isOpen && totalItems > 0 && (
                    <motion.button
                        initial={{ scale: 0, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0, opacity: 0, y: 20 }}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsOpen(true)}
                        className="fixed bottom-6 right-6 lg:bottom-10 lg:right-10 z-40 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-full p-4 shadow-[0_4px_30px_rgba(249,115,22,0.6)] flex items-center justify-center gap-2 group border border-white/20"
                    >
                        <div className="relative">
                            <ShoppingBag size={24} className="group-hover:scale-110 transition-transform" />
                            <motion.span
                                key={totalItems}
                                initial={{ scale: 1.5 }}
                                animate={{ scale: 1 }}
                                className="absolute -top-3 -right-3 bg-white text-orange-600 text-[11px] font-black w-6 h-6 flex items-center justify-center rounded-full leading-none shadow-md border-2 border-orange-600"
                            >
                                {totalItems}
                            </motion.span>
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
                            transition={{ duration: 0.3 }}
                            onClick={() => setIsOpen(false)}
                            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 cursor-pointer"
                        />
                        <motion.div
                            initial={{ y: '100%' }}
                            animate={{ y: 0 }}
                            exit={{ y: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed bottom-0 left-0 right-0 md:left-auto md:right-6 md:bottom-auto md:top-24 md:w-[420px] z-50 bg-black md:rounded-3xl rounded-t-[2.5rem] border md:border-white/10 border-t border-t-orange-500/30 flex flex-col max-h-[85vh] shadow-[0_0_60px_rgba(0,0,0,1)] overflow-hidden"
                            onClick={(e) => e.stopPropagation()} // Prevent closing when tapping inside
                        >
                            {/* Inner glowing header line on mobile */}
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/3 h-1 bg-white/20 rounded-b-full md:hidden" />
                            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-orange-500/50 to-transparent" />

                            <div className="flex justify-between items-center p-6 md:p-8 pb-4">
                                <div>
                                    <h3 className="font-black text-2xl tracking-widest text-white uppercase">Ваш заказ</h3>
                                </div>
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setIsOpen(false)}
                                    className="w-10 h-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/20 transition-all"
                                >
                                    <X size={20} />
                                </motion.button>
                            </div>

                            <div className="overflow-y-auto px-6 md:px-8 pb-8 pt-2 scrollbar-thin">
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
