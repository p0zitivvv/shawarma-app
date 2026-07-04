'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, MessageCircle } from 'lucide-react';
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
            `Новый заказ`,
            ``,
            `Имя: ${sanitizeInput(form.name)}`,
            `Телефон: ${sanitizeInput(form.phone)}`,
            `Адрес: ${sanitizeInput(form.address)}`,
            form.comment ? `Комментарий: ${sanitizeInput(form.comment)}` : '',
            ``,
            `Заказ:`,
            orderLines,
            ``,
            `Итого: ${total.toLocaleString('ru-KZ')} ₸`,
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
                        onClick={onClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-md z-50"
                    />

                    {/* Modal */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.92, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.92, y: 30 }}
                        transition={{ type: 'spring', stiffness: 280, damping: 28 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none"
                    >
                        <div className="bg-zinc-950 border border-white/10 rounded-3xl p-8 w-full max-w-lg pointer-events-auto shadow-2xl max-h-[90vh] overflow-y-auto">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-8">
                                <div>
                                    <h2 className="text-white font-black text-2xl">Оформление заказа</h2>
                                    <p className="text-white/40 text-sm mt-1">Заказ придёт в WhatsApp</p>
                                </div>
                                <button
                                    onClick={onClose}
                                    className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 hover:text-white hover:border-white/50 transition-all"
                                >
                                    <X size={18} />
                                </button>
                            </div>

                            {/* Order summary */}
                            <div className="bg-white/5 rounded-2xl p-4 mb-8">
                                <p className="text-white/40 text-xs uppercase tracking-widest mb-3">Ваш заказ</p>
                                <div className="space-y-2">
                                    {items.map((item) => (
                                        <div key={item.id} className="flex justify-between text-sm">
                                            <span className="text-white/70">
                                                {item.name} <span className="text-white/30">×{item.quantity}</span>
                                            </span>
                                            <span className="text-white font-semibold">
                                                {(item.price * item.quantity).toLocaleString('ru-KZ')} ₸
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <div className="border-t border-white/10 mt-3 pt-3 flex justify-between">
                                    <span className="text-white/60 font-medium">Итого:</span>
                                    <span className="text-white font-black text-lg">
                                        {total.toLocaleString('ru-KZ')} <span className="text-orange-500">₸</span>
                                    </span>
                                </div>
                            </div>

                            {/* Form */}
                            <form onSubmit={handleSubmit} className="space-y-4">
                                {[
                                    { name: 'name', label: 'Имя', placeholder: 'Иван', type: 'text', required: true },
                                    { name: 'phone', label: 'Телефон', placeholder: '+7 (XXX) XXX-XX-XX', type: 'tel', required: true },
                                    { name: 'address', label: 'Адрес доставки', placeholder: 'ул. Абая 1, кв. 10', type: 'text', required: true },
                                ].map((field) => (
                                    <div key={field.name}>
                                        <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">
                                            {field.label}
                                        </label>
                                        <input
                                            type={field.type}
                                            name={field.name}
                                            placeholder={field.placeholder}
                                            required={field.required}
                                            value={form[field.name as keyof typeof form]}
                                            onChange={handleChange}
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/50 focus:bg-white/8 transition-all text-sm"
                                        />
                                    </div>
                                ))}

                                <div>
                                    <label className="block text-white/50 text-xs uppercase tracking-widest mb-2">
                                        Комментарий <span className="text-white/20">(необязательно)</span>
                                    </label>
                                    <textarea
                                        name="comment"
                                        placeholder="Например: без лука, позвоните за 30 мин..."
                                        rows={3}
                                        value={form.comment}
                                        onChange={handleChange}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-orange-500/50 transition-all text-sm resize-none"
                                    />
                                </div>

                                <motion.button
                                    type="submit"
                                    disabled={loading}
                                    whileTap={{ scale: 0.97 }}
                                    className="w-full py-4 bg-[#25D366] hover:bg-[#1ebd5a] text-white font-bold tracking-widest uppercase text-sm rounded-xl transition-all duration-300 flex items-center justify-center gap-3 hover:shadow-[0_0_30px_rgba(37,211,102,0.4)] disabled:opacity-50"
                                >
                                    <MessageCircle size={18} />
                                    {loading ? 'Отправка...' : 'Отправить в WhatsApp'}
                                </motion.button>
                            </form>
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
