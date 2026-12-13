import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, MessageCircle, X, Sparkles } from 'lucide-react';
import { RibbonDivider } from './BrandLogo';
import { CakeImage } from './CakeImage';
import { CAKE_GALLERY, GALLERY_CATEGORIES, buildWhatsAppUrl } from '../data/bakeryData';

export function CakeGallerySection({ onSelectCakeForEnquiry }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCake, setSelectedCake] = useState(null);

  const filteredCakes =
    activeCategory === 'All'
      ? CAKE_GALLERY
      : CAKE_GALLERY.filter((cake) => cake.category === activeCategory);

  return (
    <section id="collection" className="py-16 sm:py-24 bg-white/55 border-y border-[#F8D9EC]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#EFE1F6] text-[#75417F] text-xs font-semibold uppercase tracking-widest">
            Our Cake Collection
          </span>
          <h2 className="mt-3 font-[var(--font-script)] text-4xl sm:text-5xl font-bold text-[#75417F]">
            Sweet Creations Made to Adore
          </h2>
          <RibbonDivider />
          <p className="text-base text-[#7A6380]">
            Browse our homemade birthday cakes, cute bento boxes, custom pastel themes, and special
            occasion centerpieces.
          </p>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          className="mt-9 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          role="tablist"
          aria-label="Cake collection categories"
        >
          {GALLERY_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 sm:px-5 py-2.5 rounded-full text-sm font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? 'text-white'
                    : 'text-[#75417F] bg-[#FFF9F5] border border-[#D9B5E8]/60 hover:bg-[#F8D9EC]/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="galleryActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#75417F] shadow-md shadow-[#75417F]/25"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredCakes.map((cake) => (
              <motion.article
                layout
                key={cake.id}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.35 }}
                className="group bg-[#FFF9F5] rounded-[2rem] p-3.5 border border-[#F8D9EC] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-bakery)] hover:border-[#D9B5E8] transition-all flex flex-col"
              >
                {/* Image Wrapper */}
                <div
                  onClick={() => setSelectedCake(cake)}
                  className="relative rounded-[1.5rem] overflow-hidden cursor-pointer aspect-[4/3.6]"
                >
                  <CakeImage
                    src={cake.image}
                    alt={cake.title}
                    className="w-full h-full"
                    imgClassName="group-hover:scale-108 transition-transform duration-700 ease-out"
                  />

                  {/* Top Badges */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                    <span className="px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-[11px] font-semibold text-[#75417F] shadow-sm">
                      {cake.category}
                    </span>
                    {cake.tag && (
                      <span className="px-3 py-1 rounded-full bg-[#75417F]/90 text-white text-[11px] font-semibold shadow-sm">
                        {cake.tag}
                      </span>
                    )}
                  </div>

                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-[#3B2640]/25 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/95 text-[#75417F] text-xs font-semibold shadow-md">
                      <Eye className="w-3.5 h-3.5" />
                      Preview Design
                    </span>
                  </div>
                </div>

                {/* Card Details */}
                <div className="px-2 pt-4 pb-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#3B2640] group-hover:text-[#75417F] transition-colors">
                        {cake.title}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-sm text-[#7A6380] leading-relaxed">
                      {cake.description}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#F8D9EC] flex items-center justify-between">
                    <span className="font-[var(--font-hand)] text-base font-bold text-[#75417F]">
                      {cake.weight}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        if (onSelectCakeForEnquiry) {
                          onSelectCakeForEnquiry(`${cake.title} (${cake.category})`);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#75417F] hover:text-[#5B2F64] px-3 py-1.5 rounded-full bg-[#F8D9EC]/60 hover:bg-[#D9B5E8]/60 transition-colors cursor-pointer"
                    >
                      <Sparkles className="w-3.5 h-3.5" />
                      Enquire This
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedCake && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCake(null)}
            className="fixed inset-0 z-50 bg-[#3B2640]/55 backdrop-blur-sm flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCake.title}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-xl w-full bg-[#FFF9F5] rounded-[2rem] p-4 sm:p-6 shadow-2xl border border-[#D9B5E8]"
            >
              <button
                type="button"
                onClick={() => setSelectedCake(null)}
                className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-white/95 text-[#75417F] shadow-md flex items-center justify-center hover:bg-[#F8D9EC] transition-colors cursor-pointer"
                aria-label="Close preview"
              >
                <X className="w-5 h-5" />
              </button>

              <CakeImage
                src={selectedCake.image}
                alt={selectedCake.title}
                className="rounded-[1.5rem] aspect-[4/3.4]"
              />

              <div className="mt-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full bg-[#F8D9EC] text-[#75417F] text-xs font-semibold">
                    {selectedCake.category}
                  </span>
                  <span className="px-3 py-1 rounded-full bg-[#EFE1F6] text-[#75417F] text-xs font-semibold">
                    {selectedCake.weight}
                  </span>
                </div>

                <h3 className="mt-3 font-[var(--font-display)] text-2xl font-bold text-[#3B2640]">
                  {selectedCake.title}
                </h3>
                <p className="mt-2 text-sm sm:text-base text-[#7A6380] leading-relaxed">
                  {selectedCake.description}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(
                      `Hi Sugar Petals by Likhi! ♡ I'd love to enquire about "${selectedCake.title}" (${selectedCake.category}). Please share pre-order details.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#75417F] text-white font-semibold hover:bg-[#5B2F64] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Order This on WhatsApp
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const label = `${selectedCake.title} (${selectedCake.category})`;
                      setSelectedCake(null);
                      onSelectCakeForEnquiry?.(label);
                    }}
                    className="px-5 py-3 rounded-full bg-white border border-[#D9B5E8] text-[#75417F] font-semibold hover:bg-[#F8D9EC]/50 transition-colors cursor-pointer"
                  >
                    Fill Enquiry Form
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
