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
            {/* ─── Delivery Section ─── */}
            <section id="delivery" className="relative bg-black py-28 overflow-hidden">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="text-center mb-20 flex flex-col items-center"
                    >
                        <span className="flex items-center gap-2 px-3 py-1 rounded-full border border-orange-500/20 bg-orange-500/5 text-orange-500 text-xs tracking-[0.4em] uppercase font-bold mb-6">
                            Логистика
                        </span>
                        <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase">Доставка</h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        {[
                            {
                                icon: Truck,
                                title: 'Бесплатная доставка',
                                desc: 'При заказе от 5 000 ₸. В других случаях — 500 ₸ по городу.',
                            },
                            {
                                icon: Clock,
                                title: 'Время доставки',
                                desc: 'С пылу с жару. В течение 45–60 минут после оформления.',
                            },
                            {
                                icon: MapPin,
                                title: 'Зона доставки',
                                desc: 'Доставляем по всему городу и пригороду в радиусе 15 км.',
                            },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.95, y: 30 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1, duration: 0.6, type: "spring", bounce: 0.3 }}
                                className="group text-center px-8 py-10 bg-white/5 backdrop-blur-sm border border-white/5 rounded-3xl hover:bg-white/10 hover:border-orange-500/30 transition-all duration-300"
                            >
                                <div className="w-16 h-16 rounded-full bg-black border border-orange-500/30 flex items-center justify-center mx-auto mb-6 shadow-[0_0_15px_rgba(249,115,22,0.1)] group-hover:shadow-[0_0_25px_rgba(249,115,22,0.3)] transition-all">
                                    <item.icon size={26} className="text-orange-500" />
                                </div>
                                <h3 className="text-white font-bold text-xl mb-3">{item.title}</h3>
                                <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ─── Hours & Contacts ─── */}
            <section id="contacts" className="relative bg-zinc-950 py-28 border-t border-white/5">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-12">

                        {/* Texts block */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="space-y-12"
                        >
                            {/* Schedule */}
                            <div>
                                <span className="text-orange-500 text-xs tracking-[0.4em] uppercase font-bold">График</span>
                                <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-8 uppercase tracking-wide">Время работы</h2>
                                <div className="space-y-4">
                                    {[
                                        { day: 'Понедельник — Пятница', hours: '10:00 — 23:00' },
                                        { day: 'Суббота — Воскресенье', hours: '10:00 — 00:00' },
                                        { day: 'Доставка', hours: '10:00 — 22:30' },
                                    ].map((row, i) => (
                                        <div key={i} className="flex items-center justify-between py-4 border-b border-white/10 group">
                                            <span className="text-white/60 text-sm font-medium group-hover:text-white transition-colors">{row.day}</span>
                                            <span className="text-white font-bold text-sm bg-white/5 px-3 py-1 rounded-md">{row.hours}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Contact Links */}
                            <div>
                                <span className="text-orange-500 text-xs tracking-[0.4em] uppercase font-bold">Связь</span>
                                <h2 className="text-3xl sm:text-4xl font-black text-white mt-3 mb-8 uppercase tracking-wide">Контакты</h2>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <a
                                        href="tel:+77001234567"
                                        className="flex items-center gap-4 group p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-orange-500/30 transition-all"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center group-hover:border-orange-500/40 shadow-inner group-hover:shadow-[0_0_15px_rgba(249,115,22,0.2)] transition-all">
                                            <Phone size={18} className="text-white/50 group-hover:text-orange-400 transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs uppercase tracking-widest font-bold">Телефон</p>
                                            <p className="text-white font-bold mt-1">+7 700 123-45-67</p>
                                        </div>
                                    </a>

                                    <a
                                        href={`https://wa.me/${WHATSAPP_NUMBER}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 group p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-green-500/30 transition-all"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center group-hover:border-green-500/40 shadow-inner group-hover:shadow-[0_0_15px_rgba(37,211,102,0.2)] transition-all">
                                            <MessageCircle size={18} className="text-white/50 group-hover:text-[#25D366] transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs uppercase tracking-widest font-bold">WhatsApp</p>
                                            <p className="text-white font-bold mt-1">Оформить заказ</p>
                                        </div>
                                    </a>

                                    <a
                                        href={`https://instagram.com/${INSTAGRAM}`}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center gap-4 group p-4 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-pink-500/30 transition-all"
                                    >
                                        <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center group-hover:border-pink-500/40 shadow-inner group-hover:shadow-[0_0_15px_rgba(236,72,153,0.2)] transition-all">
                                            <InstagramIcon className="text-white/50 group-hover:text-pink-500 transition-colors" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs uppercase tracking-widest font-bold">Instagram</p>
                                            <p className="text-white font-bold mt-1">@{INSTAGRAM}</p>
                                        </div>
                                    </a>

                                    <div className="flex items-center gap-4 p-4 bg-white/5 border border-white/5 rounded-2xl">
                                        <div className="w-12 h-12 rounded-xl bg-black border border-white/10 flex items-center justify-center">
                                            <MapPin size={18} className="text-white/50" />
                                        </div>
                                        <div>
                                            <p className="text-white/30 text-xs uppercase tracking-widest font-bold">Главная точка</p>
                                            <p className="text-white font-bold mt-1">ул. Алматы 15</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Map Embedded with overlay style */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.7 }}
                            className="rounded-[2rem] overflow-hidden border border-white/10 min-h-[400px] relative bg-neutral-900 shadow-2xl"
                        >
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11863.688455374282!2d76.94541935!3d43.25653035!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38836ef7f01fde49%3A0x9e4e71e27edfe62f!2sAlmaty!5e0!3m2!1sen!2skz!4v1"
                                width="100%"
                                height="100%"
                                style={{ border: 0, minHeight: 400, filter: 'grayscale(60%) sepia(20%) hue-rotate(340deg) brightness(0.6) contrast(1.2)' }}
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                            {/* Inner border glass overlay */}
                            <div className="absolute inset-0 pointer-events-none border border-white/10 rounded-[2rem] shadow-[inset_0_0_30px_rgba(0,0,0,0.5)]" />
                        </motion.div>
                    </div>
                </div>
            </section>
        </>
    );
}
