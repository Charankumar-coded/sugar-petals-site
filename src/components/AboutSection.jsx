import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Sparkles, Award, PartyPopper } from 'lucide-react';
import { RibbonDivider } from './BrandLogo';
import { CakeImage } from './CakeImage';
import { ABOUT_HIGHLIGHTS, HERO_SHOWCASE } from '../data/bakeryData';

const PILLAR_ICONS = {
  homemade: Heart,
  'fresh-order': Sparkles,
  presentation: Award,
  celebrations: PartyPopper,
};

export function AboutSection() {
  return (
    <section id="about" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left — Real Cake Showcase Frame */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 order-2 lg:order-1"
          >
            <div className="relative max-w-md mx-auto">
              <div className="absolute -inset-3 rounded-[2rem] bg-[#F8D9EC]/65 rotate-2" />
              <div className="relative bg-white p-3.5 rounded-[2rem] shadow-[var(--shadow-bakery)] border border-[#D9B5E8]/50">
                <CakeImage
                  src={HERO_SHOWCASE.secondaryImage}
                  alt={HERO_SHOWCASE.secondaryAlt}
                  className="rounded-[1.5rem] aspect-[4/4.4]"
                  imgClassName="hover:scale-105 transition-transform duration-700"
                />
                <div className="mt-3 px-2 pb-1 flex items-center justify-between text-sm">
                  <span className="font-[var(--font-hand)] text-xl font-bold text-[#75417F]">
                    Crafted with Love in Vijayawada ♡
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFE1F6] text-[#75417F] text-xs font-semibold">
                    100% Homemade
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right — Brand Story & 4 Highlights */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 order-1 lg:order-2"
          >
            <div className="text-center lg:text-left">
              <span className="inline-block px-4 py-1 rounded-full bg-[#F8D9EC]/75 text-[#75417F] text-xs font-semibold uppercase tracking-widest">
                About Us
              </span>
              <h2 className="mt-3 font-[var(--font-script)] text-4xl sm:text-5xl font-bold text-[#75417F]">
                Baked Gently From Our Home Kitchen
              </h2>
              <RibbonDivider className="lg:justify-start" />
              <p className="mt-3 text-base sm:text-lg text-[#7A6380] leading-relaxed">
                Welcome to <strong className="text-[#3B2640]">Sugar Petals by Likhi</strong> — a
                warm, boutique homemade cake studio rooted in{' '}
                <strong className="text-[#3B2640]">Vijayawada, Andhra Pradesh</strong>. What began
                as a heartfelt passion for baking for loved ones has blossomed into crafting dainty,
                delicious cakes for your most cherished celebrations.
              </p>
            </div>

            {/* 4 Key Highlights */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {ABOUT_HIGHLIGHTS.map((item, idx) => {
                const Icon = PILLAR_ICONS[item.id] || Heart;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group p-5 rounded-3xl bg-white border border-[#F8D9EC] shadow-[var(--shadow-card)] hover:border-[#D9B5E8] hover:-translate-y-1 transition-all"
                  >
                    <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#F8D9EC] to-[#EFE1F6] flex items-center justify-center text-[#75417F] mb-3 group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#3B2640]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-[#7A6380] leading-relaxed">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
