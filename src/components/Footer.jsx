import React from 'react';
import { Heart, MapPin, MessageCircle, Instagram } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { BUSINESS_INFO, buildWhatsAppUrl } from '../data/bakeryData';

export function Footer() {
  return (
    <footer className="bg-[#FFF2E8]/70 border-t border-[#D9B5E8]/50 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[#D9B5E8]/40">
          <div className="text-center md:text-left">
            <BrandLogo size="md" showTagline />
            <p className="mt-3 text-sm text-[#7A6380] flex items-center justify-center md:justify-start gap-1.5">
              <MapPin className="w-4 h-4 text-[#75417F]" />
              <span>{BUSINESS_INFO.location} • Pre-orders Only</span>
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5 text-sm font-medium text-[#3B2640]">
            <a href="#home" className="hover:text-[#75417F] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#75417F] transition-colors">
              About
            </a>
            <a href="#collection" className="hover:text-[#75417F] transition-colors">
              Collection
            </a>
            <a href="#menu" className="hover:text-[#75417F] transition-colors">
              Menu
            </a>
            <a href="#contact" className="hover:text-[#75417F] transition-colors">
              Contact
            </a>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {BUSINESS_INFO.instagramUrl && (
              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white text-[#75417F] border border-[#D9B5E8] text-sm font-semibold shadow-xs hover:bg-[#F8D9EC]/50 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
            )}
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#75417F] text-white text-sm font-semibold shadow-sm hover:bg-[#5B2F64] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order on WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#7A6380]">
          <p>
            © {new Date().getFullYear()} {BUSINESS_INFO.brandName}. All rights reserved.
          </p>
          <p className="inline-flex items-center gap-1 font-[var(--font-hand)] text-base text-[#75417F]">
            <span>Baked fresh with love</span>
            <Heart className="w-3.5 h-3.5 fill-[#F8D9EC] text-[#75417F]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
