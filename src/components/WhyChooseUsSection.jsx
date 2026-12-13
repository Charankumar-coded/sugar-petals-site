import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Heart, Palette, Clock, Gift } from 'lucide-react';
import { RibbonDivider } from './BrandLogo';
import { WHY_CHOOSE_US } from '../data/bakeryData';

const ICONS = {
  sparkles: Sparkles,
  heart: Heart,
  palette: Palette,
  clock: Clock,
  gift: Gift,
};

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-16 sm:py-24 bg-white/60 border-y border-[#F8D9EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#EFE1F6] text-[#75417F] text-xs font-semibold uppercase tracking-widest">
            Why Choose Us?
          </span>
          <h2 className="mt-3 font-[var(--font-script)] text-4xl sm:text-5xl font-bold text-[#75417F]">
            The Sugar Petals Promise
          </h2>
          <RibbonDivider />
          <p className="text-base text-[#7A6380]">
            Every detail matters — from the freshness of our homemade batter to the ribbons and
            petals on your cake box.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {WHY_CHOOSE_US.map((item, idx) => {
            const Icon = ICONS[item.icon] || Heart;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.07 }}
                className="group p-6 rounded-[1.8rem] bg-[#FFF9F5] border border-[#F8D9EC] shadow-[var(--shadow-card)] hover:border-[#D9B5E8] hover:shadow-[var(--shadow-bakery)] hover:-translate-y-1.5 transition-all text-center flex flex-col items-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F8D9EC] via-[#FFF9F5] to-[#D9B5E8]/70 border border-[#D9B5E8]/50 flex items-center justify-center text-[#75417F] mb-4 group-hover:scale-110 group-hover:rotate-3 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#3B2640]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm text-[#7A6380] leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
