import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, MessageCircle, ArrowDown, Heart, MapPin } from 'lucide-react';
import { BrandLogo, LavenderSprig, CupcakeDoodle } from './BrandLogo';
import { CakeImage } from './CakeImage';
import { BUSINESS_INFO, HERO_SHOWCASE, buildWhatsAppUrl } from '../data/bakeryData';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
    >
      {/* Decorative Soft Floral & Pastel Glows */}
      <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-[#F8D9EC]/60 blur-3xl" />
      <div className="pointer-events-none absolute top-20 -right-24 w-96 h-96 rounded-full bg-[#D9B5E8]/45 blur-3xl" />
      <LavenderSprig className="pointer-events-none hidden lg:block absolute top-8 left-8 w-28 h-28 opacity-55 -rotate-12" />
      <LavenderSprig className="pointer-events-none hidden lg:block absolute bottom-10 right-10 w-32 h-32 opacity-45 rotate-180" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column — Brand Story & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className="lg:col-span-6 text-center lg:text-left flex flex-col items-center lg:items-start"
          >
            {/* Brand Logo + Location Pill */}
            <div className="mb-5 flex flex-col items-center lg:items-start gap-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-[#D9B5E8]/60 shadow-sm text-xs sm:text-sm font-medium text-[#75417F]">
                <MapPin className="w-3.5 h-3.5 text-[#75417F]" />
                <span>Homemade Bakery • Vijayawada, AP</span>
                <Heart className="w-3.5 h-3.5 fill-[#F8D9EC] text-[#75417F]" />
              </div>

              <div className="pt-2">
                <BrandLogo size="lg" showTagline />
              </div>
            </div>

            {/* Main Heading */}
            <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.15] text-[#3B2640] tracking-tight">
              Every Cake Tells a{' '}
              <span className="font-[var(--font-script)] text-[1.16em] text-[#75417F] font-bold inline-block">
                Sweet Story.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-base sm:text-lg text-[#7A6380] max-w-xl leading-relaxed">
              Freshly baked with love, made specially for your sweetest moments.
            </p>

            {/* Tagline & Pre-Order Chip */}
            <div className="mt-4 flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-sm">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F8D9EC]/75 text-[#75417F] font-[var(--font-hand)] text-lg font-semibold">
                <Sparkles className="w-4 h-4" />
                {BUSINESS_INFO.tagline}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#EFE1F6] text-[#75417F] font-medium text-xs sm:text-sm">
                Pre-orders Only • Baked Fresh
              </span>
            </div>

            {/* CTA Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <a
                href="#collection"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-[#75417F] text-white font-semibold shadow-lg shadow-[#75417F]/25 hover:bg-[#5B2F64] hover:-translate-y-0.5 transition-all"
              >
                <span>Explore Our Cakes</span>
                <ArrowDown className="w-4 h-4" />
              </a>

              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-full bg-white text-[#75417F] font-semibold border-2 border-[#D9B5E8] shadow-sm hover:bg-[#F8D9EC]/50 hover:border-[#75417F]/50 hover:-translate-y-0.5 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column — Editorial Cake Photography Collage */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-6 relative flex justify-center"
          >
            <div className="relative w-full max-w-md sm:max-w-lg">
              {/* Soft lavender gingham backing card */}
              <div className="absolute -inset-3 sm:-inset-5 rounded-[2.5rem] bg-lavender-gingham border border-[#D9B5E8]/50 -rotate-2" />

              {/* Main Hero Cake Card */}
              <div className="relative rounded-[2.2rem] bg-white p-3 sm:p-4 shadow-[var(--shadow-bakery)] border border-[#F8D9EC]">
                <CakeImage
                  src={HERO_SHOWCASE.primaryImage}
                  alt={HERO_SHOWCASE.primaryAlt}
                  className="rounded-[1.7rem] aspect-[4/4.3]"
                  imgClassName="hover:scale-105 transition-transform duration-700"
                />

                {/* Cute Floating Sticker: Homemade with Love */}
                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -top-4 -right-3 sm:-right-6 bg-white/95 backdrop-blur-sm px-4 py-2.5 rounded-2xl shadow-lg border border-[#F8D9EC] flex items-center gap-2.5"
                >
                  <CupcakeDoodle className="w-7 h-7" />
                  <div className="text-left">
                    <p className="font-[var(--font-hand)] text-lg font-bold text-[#75417F] leading-none">
                      Made Fresh!
                    </p>
                    <p className="text-[11px] text-[#7A6380]">Prepared upon order</p>
                  </div>
                </motion.div>

                {/* Secondary Real Cake Inset Card */}
                <motion.div
                  animate={{ y: [0, 5, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
                  className="hidden sm:block absolute -bottom-7 -left-8 w-44 bg-white p-2 rounded-2xl shadow-xl border border-[#D9B5E8]/70 -rotate-3"
                >
                  <CakeImage
                    src={HERO_SHOWCASE.secondaryImage}
                    alt={HERO_SHOWCASE.secondaryAlt}
                    className="rounded-xl aspect-square"
                  />
                  <p className="mt-1.5 text-center font-[var(--font-hand)] text-sm font-bold text-[#75417F]">
                    Only Pre-Orders ♡
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
