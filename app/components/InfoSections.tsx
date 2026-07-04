'use client';

import { motion } from 'framer-motion';
import { Truck, Clock, MapPin, Phone, MessageCircle } from 'lucide-react';

function InstagramIcon({ className }: { className?: string }) {
    return (
        <svg className={className} xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <circle cx="12" cy="12" r="4" />
            <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
    );
}

const WHATSAPP_NUMBER = '77081042366';
const INSTAGRAM = 'street.doner.kz';

export default function InfoSections() {
    return (
        <>
            {/* Delivery */}
            <section id="delivery" className="bg-black py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >
                        <span className="text-orange-500 text-xs tracking-[0.4em] uppercase font-semibold">Логистика</span>
                        <h2 className="text-5xl md:text-6xl font-black text-white mt-3 mb-4">Доставка</h2>
                        <div className="w-16 h-px bg-orange-600 mx-auto" />
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            {
                                icon: Truck,
                                title: 'Бесплатная доставка',
                                desc: 'При заказе от 5 000 ₸. Иначе — 500 ₸ по городу.',
                            },
                            {
                                icon: Clock,
                                title: 'Время доставки',
                                desc: '45–60 минут после подтверждения заказа.',
                            },
                            {
                                icon: MapPin,
                                title: 'Зона доставки',
                                desc: 'Доставляем по всему городу и пригороду в радиусе 15 км.',
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6 }}
                                className="text-center p-8 bg-zinc-900/60 border border-white/5 rounded-2xl"
                            >
                                <div className="w-16 h-16 rounded-full bg-orange-600/10 border border-orange-600/20 flex items-center justify-center mx-auto mb-5">
                                    <item.icon size={26} className="text-orange-500" />
                                </div>
                                <h3 className="text-white font-bold text-lg mb-3">{item.title}</h3>
                                <p className="text-white/40 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Hours + Map + Contacts */}
            <section id="contacts" className="bg-zinc-950 py-24">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Working hours + contacts */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="space-y-8"
                        >
                            <div>
                                <span className="text-orange-500 text-xs tracking-[0.4em] uppercase font-semibold">График</span>
                                <h2 className="text-4xl font-black text-white mt-2 mb-6">Время работы</h2>
                                <div className="space-y-3">
                                    {[
                                        { day: 'Понедельник — Пятница', hours: '10:00 — 23:00' },
                                        { day: 'Суббота — Воскресенье', hours: '10:00 — 00:00' },
                                        { day: 'Доставка', hours: '10:00 — 22:30' },
                                    ].map((row, i) => (
                                        <div key={i} className="flex items-center justify-between py-3 border-b border-white/8">
                                            <span className="text-white/50 text-sm">{row.day}</span>
                                            <span className="text-white font-semibold text-sm">{row.hours}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <span className="text-orange-500 text-xs tracking-[0.4em] uppercase font-semibold">Свяжитесь с нами</span>
                                <h2 className="text-4xl font-black text-white mt-2 mb-6">Контакты</h2>
                                <div className="space-y-4">
                                    <a
                                        href="tel:+77001234567"
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-orange-500/40 group-hover:bg-orange-600/10 transition-all">
                                            <Phone size={18} className="text-white/50 group-hover:text-orange-400 transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs">Телефон</p>
                                            <p className="text-white font-semibold">+7 (700) 123-45-67</p>
                                        </div>
                                    </a>

                                    <a
                                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-green-500/40 group-hover:bg-green-600/10 transition-all">
                                            <MessageCircle size={18} className="text-white/50 group-hover:text-green-400 transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs">WhatsApp</p>
                                            <p className="text-white font-semibold">Написать нам</p>
                                        </div>
                                    </a>

                                    <a
                                        href={`https://instagram.com/${INSTAGRAM}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 group"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-pink-500/40 group-hover:bg-pink-600/10 transition-all">
                                            <InstagramIcon className="text-white/50 group-hover:text-pink-400 transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs">Instagram</p>
                                            <p className="text-white font-semibold">@{INSTAGRAM}</p>
                                        </div>
                                    </a>

                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center">
                                            <MapPin size={18} className="text-white/50" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs">Адрес</p>
                                            <p className="text-white font-semibold">ул. Алматы 15, г. Алматы</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Map placeholder */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="rounded-2xl overflow-hidden border border-white/8 min-h-[400px] relative bg-zinc-900"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11863.688455374282!2d76.94541935!3d43.25653035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836ef7f01fde49%3A0x9e4e71e27edfe62f!2sAlmaty!5e0!3m2!1sen!2skz!4v1"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: 400, filter: 'grayscale(80%) brightness(0.5)' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                            <div className="absolute inset-0 pointer-events-none border border-white/5 rounded-2xl" />
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
