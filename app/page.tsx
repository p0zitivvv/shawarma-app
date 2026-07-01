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

        {/* Menu + Cart layout */}
        <div className="bg-black">
          <div className="max-w-[1600px] mx-auto">
            <div className="flex flex-col lg:flex-row gap-0 lg:gap-8 px-0 lg:px-10 xl:px-16">
              {/* Menu */}
              <div className="flex-1 min-w-0">
                <MenuSection />
              </div>

              {/* Cart sidebar - desktop */}
              <div className="hidden lg:block w-[340px] xl:w-[380px] flex-shrink-0 pt-24 pb-10">
                <div className="sticky top-24 bg-zinc-900/80 backdrop-blur-xl border border-white/8 rounded-2xl p-6 flex flex-col max-h-[calc(100vh-8rem)]">
                  <div className="overflow-y-auto scrollbar-thin">
                    <CartSidebar onCheckout={() => setOrderOpen(true)} />
                  </div>
                </div>
              </div>
            </div>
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
