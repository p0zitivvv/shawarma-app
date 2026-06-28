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
  title: 'Sakura Sushi — Премиальная японская кухня с доставкой',
  description:
    'Суши, роллы и сеты высочайшего качества с быстрой доставкой. Свежие ингредиенты, мастер-повара, японские традиции. Оформите заказ за одно нажатие через WhatsApp.',
  keywords: 'суши, роллы, сеты, доставка суши, японская кухня, sakura sushi',
  openGraph: {
    title: 'Sakura Sushi — Японская кухня',
    description: 'Премиальные суши и роллы с доставкой',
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
