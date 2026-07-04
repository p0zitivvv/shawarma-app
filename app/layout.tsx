import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { CartProvider } from './context/CartContext';

const inter = Inter({
  subsets: ['latin', 'cyrillic'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'Street Döner — Премиальная турецкая кухня с доставкой',
  description:
    'Суши, роллы и сеты высочайшего качества с быстрой доставкой. Свежие ингредиенты, мастер-повара, турецкие традиции. Оформите заказ за одно нажатие через WhatsApp.',
  keywords: 'шаурму, роллы, сеты, доставка шаурму, турецкая кухня, sakura sushi',
  openGraph: {
    title: 'Street Döner — турецкая кухня',
    description: 'Премиальные шаурму и роллы с доставкой',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={inter.variable}>
      <body className="bg-black text-white antialiased font-sans">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
