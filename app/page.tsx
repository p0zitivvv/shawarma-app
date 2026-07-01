'use client';

import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import MenuSection from './components/MenuSection';
import CartSidebar from './components/CartSidebar';
import MobileCart from './components/MobileCart';
import OrderModal from './components/OrderModal';
import WhyUs from './components/WhyUs';
import InfoSections from './components/InfoSections';
import Footer from './components/Footer';

export default function Home() {
  const [orderOpen, setOrderOpen] = useState(false);

  return (
    <>
      <Header />
      <main>
        <Hero />

        {/* Menu only layout (Cart is floating) */}
        <div className="bg-black">
          <div className="max-w-[1600px] mx-auto px-6 lg:px-10 xl:px-16">
            <MenuSection />
          </div>
        </div>

        <WhyUs />
        <InfoSections />
      </main>
      <Footer />
      <OrderModal isOpen={orderOpen} onClose={() => setOrderOpen(false)} />
      <MobileCart onCheckout={() => setOrderOpen(true)} />
    </>
  );
}
