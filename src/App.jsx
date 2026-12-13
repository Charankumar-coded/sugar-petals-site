import React, { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { CakeGallerySection } from './components/CakeGallerySection';
import { MenuSection } from './components/MenuSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { PreOrderBanner } from './components/PreOrderBanner';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { buildWhatsAppUrl } from './data/bakeryData';

export default function App() {
  const [preselectedCake, setPreselectedCake] = useState('');

  const handleSelectCakeForEnquiry = (cakeLabel) => {
    setPreselectedCake(cakeLabel);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col">
        <Navbar />

        <main className="flex-1">
          <HeroSection />
          <AboutSection />
          <CakeGallerySection onSelectCakeForEnquiry={handleSelectCakeForEnquiry} />
          <MenuSection onSelectCakeForEnquiry={handleSelectCakeForEnquiry} />
          <WhyChooseUsSection />
          <PreOrderBanner />
          <ContactSection preselectedCake={preselectedCake} />
        </main>

        <Footer />

        {/* Subtle Floating WhatsApp Quick Button */}
        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Order on WhatsApp"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-[#75417F] text-white text-sm font-semibold shadow-xl shadow-[#75417F]/30 hover:bg-[#5B2F64] hover:scale-105 transition-all"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="hidden sm:inline">WhatsApp Order</span>
        </a>
      </div>
    </MotionConfig>
  );
}
