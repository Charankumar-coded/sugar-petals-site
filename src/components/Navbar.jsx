import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, MessageCircle } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { buildWhatsAppUrl } from '../data/bakeryData';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Collection', href: '#collection' },
  { label: 'Menu', href: '#menu' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Pre-Orders', href: '#pre-orders' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleMobileNavClick = (e, href) => {
    e.preventDefault();
    setMobileOpen(false);
    const targetId = href.replace('#', '');
    const targetEl = document.getElementById(targetId);
    if (targetEl) {
      const headerOffset = 80;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top, behavior: 'smooth' });
      window.history.replaceState(null, '', href);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FFF9F5]/92 backdrop-blur-md shadow-[0_8px_30px_-12px_rgba(117,65,127,0.18)] border-b border-[#D9B5E8]/40'
          : 'bg-[#FFF9F5]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <a
            href="#home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#75417F] rounded-xl px-1 py-0.5 transition-transform hover:scale-[1.02]"
            aria-label="Sugar Petals by Likhi Home"
          >
            <BrandLogo size="sm" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2" aria-label="Main navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3.5 py-2 rounded-full text-sm font-medium text-[#3B2640] hover:text-[#75417F] hover:bg-[#F8D9EC]/50 transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA & Mobile Hamburger */}
          <div className="flex items-center gap-3">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#75417F] text-white text-sm font-semibold shadow-md shadow-[#75417F]/20 hover:bg-[#5B2F64] hover:-translate-y-0.5 transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order Now</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#F8D9EC]/60 text-[#75417F] hover:bg-[#D9B5E8]/50 transition-colors"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer (positioned outside header flow so closing never cancels mobile scroll) */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden absolute top-full left-0 right-0 z-50 bg-[#FFF9F5]/98 backdrop-blur-md border-b border-[#D9B5E8]/50 shadow-xl"
          >
            <nav className="px-5 py-4 flex flex-col gap-1.5" aria-label="Mobile navigation">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleMobileNavClick(e, link.href)}
                  className="px-4 py-3 rounded-2xl text-base font-medium text-[#3B2640] active:bg-[#F8D9EC]/80 hover:bg-[#F8D9EC]/50 hover:text-[#75417F] transition-colors touch-manipulation"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#75417F] text-white font-semibold shadow-md touch-manipulation"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Order on WhatsApp</span>
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
