import React from 'react';
import { motion } from 'framer-motion';
import { Cake, Heart, MessageCircle, Sparkles, Check } from 'lucide-react';
import { RibbonDivider, CupcakeDoodle } from './BrandLogo';
import { BIRTHDAY_MENU, BENTO_MENU, buildWhatsAppUrl } from '../data/bakeryData';

export function MenuSection({ onSelectCakeForEnquiry }) {
  return (
    <section id="menu" className="py-16 sm:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#F8D9EC] text-[#75417F] text-xs font-semibold uppercase tracking-widest">
            Our Menu & Pricing
          </span>
          <h2 className="mt-3 font-[var(--font-script)] text-4xl sm:text-5xl font-bold text-[#75417F]">
            Freshly Baked Flavour Menu
          </h2>
          <RibbonDivider />
          <p className="text-base text-[#7A6380]">
            Transparent homemade pricing with customizable designs. Select any flavour to start your
            pre-order enquiry.
          </p>
        </motion.div>

        {/* Two Menu Cards */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Birthday Cakes – 500 gm */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 bg-white rounded-[2.2rem] p-6 sm:p-9 shadow-[var(--shadow-bakery)] border border-[#D9B5E8]/60 relative overflow-hidden flex flex-col justify-between"
          >
            {/* Subtle corner ribbon glow */}
            <div className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full bg-[#F8D9EC]/55 blur-2xl" />

            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#F8D9EC]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#EFE1F6] flex items-center justify-center text-[#75417F]">
                    <Cake className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#3B2640]">
                      {BIRTHDAY_MENU.title}
                    </h3>
                    <p className="text-sm text-[#7A6380]">{BIRTHDAY_MENU.subtitle}</p>
                  </div>
                </div>
                <span className="px-4 py-1.5 rounded-full bg-[#75417F] text-white text-sm font-semibold shadow-sm">
                  {BIRTHDAY_MENU.weight}
                </span>
              </div>

              {/* Menu List */}
              <ul className="mt-6 divide-y divide-[#F8D9EC]/80">
                {BIRTHDAY_MENU.items.map((item) => (
                  <li key={item.id} className="py-4 first:pt-1 last:pb-1">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="pr-2">
                        <div className="flex items-center gap-2.5">
                          <span className="font-[var(--font-display)] text-lg sm:text-xl font-semibold text-[#3B2640]">
                            {item.name}
                          </span>
                          {item.badge && (
                            <span className="px-2.5 py-0.5 rounded-full bg-[#F8D9EC]/80 text-[#75417F] text-[11px] font-semibold">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="mt-0.5 text-sm text-[#7A6380]">{item.note}</p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 mt-1 sm:mt-0">
                        <span className="text-xl font-bold text-[#75417F]">₹{item.price}</span>
                        <button
                          type="button"
                          onClick={() =>
                            onSelectCakeForEnquiry?.(
                              `Birthday Cake (500 gm) - ${item.name} (₹${item.price})`
                            )
                          }
                          className="px-3.5 py-1.5 rounded-full bg-[#FFF9F5] border border-[#D9B5E8] text-xs font-semibold text-[#75417F] hover:bg-[#75417F] hover:text-white hover:border-[#75417F] transition-colors cursor-pointer"
                        >
                          Order
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 pt-4 border-t border-[#F8D9EC] flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm text-[#7A6380]">
              <span>Looking for 1 kg or custom tiered birthday cakes?</span>
              <a
                href={buildWhatsAppUrl(
                  'Hi Sugar Petals by Likhi! ♡ I would like to enquire about a custom weight / design birthday cake.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#75417F] underline decoration-[#D9B5E8] underline-offset-4 hover:text-[#5B2F64]"
              >
                Ask for custom weights →
              </a>
            </div>
          </motion.div>

          {/* Bento Cakes – 250 gm */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 rounded-[2.2rem] p-6 sm:p-9 bg-gradient-to-br from-[#FFF9F5] via-[#FDF0F8] to-[#EFE1F6]/80 shadow-[var(--shadow-bakery)] border border-[#D9B5E8] relative overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#75417F] text-xs font-semibold shadow-sm">
                  <Sparkles className="w-3.5 h-3.5" />
                  Cute Mini Treat
                </span>
                <span className="px-4 py-1.5 rounded-full bg-[#75417F] text-white text-sm font-semibold">
                  {BENTO_MENU.weight}
                </span>
              </div>

              <div className="mt-5 flex items-center gap-3">
                <CupcakeDoodle className="w-11 h-11 shrink-0" />
                <div>
                  <h3 className="font-[var(--font-display)] text-2xl sm:text-3xl font-bold text-[#3B2640]">
                    {BENTO_MENU.title}
                  </h3>
                  <p className="text-sm text-[#7A6380] mt-0.5">{BENTO_MENU.subtitle}</p>
                </div>
              </div>

              {/* Price Spotlight */}
              <div className="mt-6 p-5 rounded-3xl bg-white/90 border border-[#F8D9EC] flex items-center justify-between shadow-sm">
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#7A6380]">
                    Starting Price ({BENTO_MENU.weight})
                  </p>
                  <p className="font-[var(--font-hand)] text-lg font-bold text-[#75417F]">
                    Gift-ready mini celebration box ♡
                  </p>
                </div>
                <span className="font-[var(--font-display)] text-4xl font-bold text-[#75417F]">
                  ₹{BENTO_MENU.price}
                </span>
              </div>

              {/* Bento Highlights */}
              <ul className="mt-6 space-y-3">
                {BENTO_MENU.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-sm text-[#3B2640]">
                    <span className="mt-0.5 w-5 h-5 rounded-full bg-white text-[#75417F] flex items-center justify-center shrink-0 shadow-xs">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              {/* Available Flavours Pills */}
              <div className="mt-6">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6380] mb-2.5">
                  Flavour & Style Options
                </p>
                <div className="flex flex-wrap gap-2">
                  {BENTO_MENU.availableFlavours.map((flavour) => (
                    <span
                      key={flavour}
                      className="px-3 py-1 rounded-full bg-white/85 border border-[#D9B5E8]/60 text-xs font-medium text-[#75417F]"
                    >
                      {flavour}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Bento Order CTA */}
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() =>
                  onSelectCakeForEnquiry?.(`Bento Cake (250 gm) - ₹${BENTO_MENU.price}`)
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#75417F] text-white font-semibold shadow-md hover:bg-[#5B2F64] transition-colors cursor-pointer"
              >
                <Heart className="w-4 h-4 fill-current" />
                Pre-order Bento Cake
              </button>
              <a
                href={buildWhatsAppUrl(
                  `Hi Sugar Petals by Likhi! ♡ I'd love to order a Bento Cake (250 gm - ₹${BENTO_MENU.price}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white text-[#75417F] font-semibold border border-[#D9B5E8] hover:bg-[#F8D9EC]/50 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
