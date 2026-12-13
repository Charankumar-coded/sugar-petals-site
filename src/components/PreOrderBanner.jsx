import React from 'react';
import { motion } from 'framer-motion';
import { CalendarHeart, MessageCircle, Sparkles } from 'lucide-react';
import { LavenderSprig } from './BrandLogo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/bakeryData';

const STEPS = [
  {
    step: '01',
    title: 'Pick Your Flavour & Theme',
    detail: 'Choose from our 500 gm Birthday Cakes, 250 gm Bento Cakes, or share a custom design.',
  },
  {
    step: '02',
    title: 'Reserve Your Date in Advance',
    detail: 'Reach out via WhatsApp or the enquiry form with your celebration date & message.',
  },
  {
    step: '03',
    title: 'Baked Fresh Upon Order',
    detail: 'We prepare your cake fresh from scratch right before your celebration in Vijayawada.',
  },
];

export function PreOrderBanner() {
  return (
    <section id="pre-orders" className="py-16 sm:py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="relative rounded-[2.5rem] bg-lavender-gingham p-3 sm:p-5 shadow-[var(--shadow-bakery)] border border-[#D9B5E8]/70 overflow-hidden"
        >
          <LavenderSprig className="pointer-events-none hidden md:block absolute -top-4 -right-4 w-32 h-32 opacity-40" />
          <LavenderSprig className="pointer-events-none hidden md:block absolute -bottom-4 -left-4 w-28 h-28 opacity-40 rotate-180" />

          <div className="relative rounded-[2rem] bg-[#FFF9F5]/95 backdrop-blur-sm px-6 py-10 sm:px-12 sm:py-14 border border-[#F8D9EC]">
            <div className="text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F8D9EC] text-[#75417F] text-xs font-bold uppercase tracking-widest mb-4">
                <CalendarHeart className="w-4 h-4" />
                <span>Order Information</span>
              </div>

              <h2 className="font-[var(--font-script)] text-4xl sm:text-6xl font-bold text-[#75417F]">
                {BUSINESS_INFO.preOrderTitle}
              </h2>

              <p className="mt-4 text-base sm:text-xl font-medium text-[#3B2640]">
                {BUSINESS_INFO.preOrderMessage}
              </p>
            </div>

            {/* 3-Step Pre-order Flow */}
            <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="p-5 rounded-3xl bg-white border border-[#F8D9EC] shadow-sm text-center sm:text-left"
                >
                  <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#EFE1F6] text-[#75417F] font-[var(--font-hand)] text-xl font-bold">
                    {item.step}
                  </span>
                  <h3 className="mt-3 font-[var(--font-display)] text-lg font-semibold text-[#3B2640]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#7A6380] leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <a
                href={buildWhatsAppUrl(
                  'Hi Sugar Petals by Likhi! ♡ I would like to book a cake pre-order in advance.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#75417F] text-white font-semibold shadow-lg shadow-[#75417F]/25 hover:bg-[#5B2F64] hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Book Your Pre-Order on WhatsApp</span>
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#F8D9EC]/65 text-[#75417F] font-semibold hover:bg-[#D9B5E8]/60 transition-colors"
              >
                <Sparkles className="w-4 h-4" />
                <span>Send Enquiry Form</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
