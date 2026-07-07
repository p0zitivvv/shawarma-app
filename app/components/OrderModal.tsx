'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import { useCart } from '../context/CartContext';

const WHATSAPP_NUMBER = '77081042366'; // Replace with actual number

interface OrderModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function OrderModal({ isOpen, onClose }: OrderModalProps) {
    const { items, total, clearCart } = useCart();
    const [form, setForm] = useState({ name: '', phone: '+7', address: '', comment: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name === 'phone') {
            let val = value;
            if (!val.startsWith('+7')) {
                val = '+7' + val.replace(/^\+?7?/, '');
            }
            const digits = val.slice(2).replace(/\D/g, '');
            setForm((prev) => ({ ...prev, phone: '+7' + digits.slice(0, 10) }));
        } else {
            setForm((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Validation: phone must be 11 characters (+7 plus 10 digits)
        if (form.phone.length < 12) {
            alert('Пожалуйста, введите корректный номер телефона (+7 и 10 цифр)');
            return;
        }

        setLoading(true);

        const orderLines = items
            .map((item) => `• ${item.name} ×${item.quantity} — ${(item.price * item.quantity).toLocaleString('ru-KZ')} ₸`)
            .join('\n');

        const sanitizeInput = (str: string) => str.replace(/[^\w\sа-яА-ЯёЁ\d.,:;()\-+]/g, '');

        const message = [
            `🔥 *Новый заказ STREET DÖNER* 🔥`,
            ``,
            `👤 Имя: ${sanitizeInput(form.name)}`,
            `📞 Телефон: ${sanitizeInput(form.phone)}`,
            `🏢 Адрес: ${sanitizeInput(form.address)}`,
            form.comment ? `📝 Комментарий: ${sanitizeInput(form.comment)}` : '',
            ``,
            `🛍 *Заказ:*`,
            orderLines,
            ``,
            `💰 *Итого:* ${total.toLocaleString('ru-KZ')} ₸`,
        ]
            .filter((line) => line !== undefined)
            .join('\n');

        const encoded = encodeURIComponent(message);
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;

        setTimeout(() => {
            window.open(url, '_blank');
            clearCart();
            onClose();
            setLoading(false);
            setForm({ name: '', phone: '+7', address: '', comment: '' });
        }, 600);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 overflow-y-auto overflow-x-hidden"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none"
                    >
                        <div className="relative bg-zinc-950/90 backdrop-blur-xl border border-white/10 rounded-[2rem] p-6 sm:p-8 w-full max-w-lg pointer-events-auto shadow-[0_20px_60px_rgba(0,0,0,0.8)] max-h-[90vh] flex flex-col overflow-hidden">
                            {/* Decorative background glow */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-600/10 rounded-full blur-[80px] pointer-events-none" />

                            {/* Header */}
                            <div className="flex items-center justify-between mb-8 relative z-10 shrink-0">
                                <div>
                                    <h2 className="text-white font-black text-2xl uppercase tracking-widest">Оформление</h2>
                                    <p className="text-orange-500/70 text-xs font-bold tracking-wider mt-1 uppercase">Заказ придёт в WhatsApp</p>
                                </div>
                                <motion.button
                                    whileTap={{ scale: 0.9 }}
                                    onClick={onClose}
                                    className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/10 transition-all"
                                >
                                    <X size={18} />
                                </motion.button>
                            </div>

                            <div className="overflow-y-auto pr-2 scrollbar-thin relative z-10">
                                {/* Order summary */}
                                <div className="bg-white/5 border border-white/5 rounded-2xl p-5 mb-8">
                                    <p className="text-white/40 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Ваш заказ</p>
                                    <div className="space-y-3">
                                        {items.map((item) => (
                                            <div key={item.id} className="flex justify-between items-start text-sm gap-4">
                                                <span className="text-white font-medium leading-tight">
                                                    {item.name} <span className="text-orange-500/70 font-semibold text-xs ml-1">×{item.quantity}</span>
                                                </span>
                                                <span className="text-white/80 font-bold whitespace-nowrap">
                                                    {(item.price * item.quantity).toLocaleString('ru-KZ')} ₸
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="border-t border-white/10 mt-4 pt-4 flex justify-between items-end">
                                        <span className="text-white/50 text-[11px] font-bold tracking-widest uppercase">Итого:</span>
                                        <span className="text-white font-black text-xl leading-none">
                                            {total.toLocaleString('ru-KZ')} <span className="text-orange-500 text-sm">₸</span>
                                        </span>
                                    </div>
                                </div>

                                {/* Form */}
                                <form id="order-form" onSubmit={handleSubmit} className="space-y-5">
                                    {[
                                        { name: 'name', label: 'Имя', placeholder: 'Как к вам обращаться?', type: 'text', required: true },
                                        { name: 'phone', label: 'Мобильный телефон', placeholder: '+7 (ХХХ) ХХХ-ХХ-ХХ', type: 'tel', required: true },
                                        { name: 'address', label: 'Адрес доставки', placeholder: 'Улица, дом, квартира...', type: 'text', required: true },
                                    ].map((field) => (
                                        <div key={field.name} className="relative group">
                                            <label className="block text-white/50 text-[10px] font-bold uppercase tracking-[0.15em] mb-2 pl-2">
                                                {field.label}
                                            </label>
                                            <input
                                                type={field.type}
                                                name={field.name}
                                                placeholder={field.placeholder}
                                                required={field.required}
                                                value={form[field.name as keyof typeof form]}
                                                onChange={handleChange}
                                                className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/50 focus:bg-white/5 transition-all text-sm shadow-inner group-focus-within:shadow-[0_0_20px_rgba(249,115,22,0.1)]"
                                            />
                                        </div>
                                    ))}

                                    <div className="relative group">
                                        <label className="block text-white/50 text-[10px] font-bold uppercase tracking-[0.15em] mb-2 pl-2">
                                            Комментарий <span className="text-white/20">(необяз.)</span>
                                        </label>
                                        <textarea
                                            name="comment"
                                            placeholder="Без лука, позвонить за 10 минут..."
                                            rows={2}
                                            value={form.comment}
                                            onChange={handleChange}
                                            className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/50 focus:bg-white/5 transition-all text-sm resize-none shadow-inner group-focus-within:shadow-[0_0_20px_rgba(249,115,22,0.1)]"
                                        />
                                    </div>
                                </form>
                            </div>

                            <div className="mt-6 shrink-0 relative z-10 pt-2 border-t border-white/5">
                                <motion.button
                                    type="submit"
                                    form="order-form"
                                    disabled={loading}
                                    whileTap={{ scale: 0.97 }}
                                    className="w-full py-4 lg:py-5 bg-gradient-to-r from-[#25D366] to-[#1DA855] text-white font-bold tracking-[0.15em] uppercase text-sm rounded-2xl transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_0_30px_rgba(37,211,102,0.3)] hover:shadow-[0_0_50px_rgba(37,211,102,0.5)] disabled:opacity-50 relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent group-hover:animate-shimmer" />
                                    <MessageCircle size={20} className="relative z-10" />
                                    <span className="relative z-10">{loading ? 'Отправляем...' : 'Отправить в WhatsApp'}</span>
                                </motion.button>
                            </div>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
