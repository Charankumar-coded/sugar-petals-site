import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  MapPin,
  MessageCircle,
  Instagram,
  Phone,
  Mail,
  Send,
  Copy,
  Check,
  Heart,
} from 'lucide-react';
import { RibbonDivider } from './BrandLogo';
import { BUSINESS_INFO, BIRTHDAY_MENU, buildWhatsAppUrl } from '../data/bakeryData';

const CAKE_OPTIONS = [
  ...BIRTHDAY_MENU.items.map((item) => `Birthday Cake (500 gm) - ${item.name} (₹${item.price})`),
  'Bento Cake (250 gm) - ₹250',
  'Custom Cake (Theme / Multi-tier)',
  'Special Occasion Cake',
];

export function ContactSection({ preselectedCake = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    cakeChoice: preselectedCake || CAKE_OPTIONS[0],
    eventDate: '',
    notes: '',
  });
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (preselectedCake) {
      setFormData((prev) => ({ ...prev, cakeChoice: preselectedCake }));
    }
  }, [preselectedCake]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const composeEnquiryMessage = () => {
    return [
      `Hi ${BUSINESS_INFO.brandName}! ♡`,
      `I would like to place a pre-order enquiry:`,
      `• Name: ${formData.name || 'Guest'}`,
      formData.phone ? `• Contact: ${formData.phone}` : null,
      `• Cake Selection: ${formData.cakeChoice}`,
      formData.eventDate ? `• Preferred Date: ${formData.eventDate}` : null,
      formData.notes ? `• Custom Message / Notes: ${formData.notes}` : null,
      `• Location: ${BUSINESS_INFO.serviceArea}`,
    ]
      .filter(Boolean)
      .join('\n');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const message = composeEnquiryMessage();
    setSubmittedMessage(message);
  };

  const handleCopy = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  const hasInstagramLink = Boolean(BUSINESS_INFO.instagramUrl && BUSINESS_INFO.instagramUrl.trim());
  const hasWhatsappNumber = Boolean(
    BUSINESS_INFO.whatsappNumber && BUSINESS_INFO.whatsappNumber.replace(/\D/g, '').length >= 10
  );

  return (
    <section id="contact" className="py-16 sm:py-24 bg-white/60 border-t border-[#F8D9EC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <span className="inline-block px-4 py-1 rounded-full bg-[#F8D9EC] text-[#75417F] text-xs font-semibold uppercase tracking-widest">
            Contact & Ordering
          </span>
          <h2 className="mt-3 font-[var(--font-script)] text-4xl sm:text-5xl font-bold text-[#75417F]">
            Let&apos;s Bake Something Sweet Together
          </h2>
          <RibbonDivider />
          <p className="text-base text-[#7A6380]">
            Serving homemade celebration cakes across{' '}
            <strong className="text-[#3B2640]">{BUSINESS_INFO.serviceArea}</strong>. Send an
            enquiry below or message us directly on WhatsApp.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column — Contact Details & Social Placeholders */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-5"
          >
            {/* Location Card */}
            <div className="p-6 rounded-[2rem] bg-[#FFF9F5] border border-[#D9B5E8]/60 shadow-[var(--shadow-card)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#EFE1F6] text-[#75417F] flex items-center justify-center shrink-0">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#3B2640]">
                    Service Location
                  </h3>
                  <p className="mt-1 text-sm sm:text-base font-medium text-[#75417F]">
                    {BUSINESS_INFO.serviceArea}
                  </p>
                  <p className="mt-1 text-sm text-[#7A6380]">{BUSINESS_INFO.location}</p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Ordering Card */}
            <div className="p-6 rounded-[2rem] bg-gradient-to-br from-[#FDF0F8] to-[#EFE1F6]/70 border border-[#D9B5E8] shadow-[var(--shadow-card)]">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#75417F] text-white flex items-center justify-center shrink-0 shadow-sm">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-[var(--font-display)] text-xl font-semibold text-[#3B2640]">
                    Order on WhatsApp
                  </h3>
                  <p className="mt-1 text-sm text-[#7A6380]">
                    Tap below to open WhatsApp with a ready-to-send pre-order message.
                  </p>
                  {!hasWhatsappNumber && (
                    <p className="mt-2 text-xs font-medium text-[#75417F] bg-white/80 px-3 py-1.5 rounded-xl border border-[#D9B5E8]/60">
                      Owner note: Add your WhatsApp number in{' '}
                      <code className="font-mono">src/data/bakeryData.js</code> to connect direct
                      chat.
                    </p>
                  )}
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#75417F] text-white text-sm font-semibold shadow-md hover:bg-[#5B2F64] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Editable Contact & Instagram Placeholders */}
            <div className="p-6 rounded-[2rem] bg-[#FFF9F5] border border-[#F8D9EC] shadow-[var(--shadow-card)] space-y-4">
              <h3 className="font-[var(--font-display)] text-lg font-semibold text-[#3B2640]">
                Connect & Details
              </h3>

              {/* Instagram */}
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-[#F8D9EC]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F8D9EC]/75 text-[#75417F] flex items-center justify-center shrink-0">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6380]">
                      Instagram
                    </p>
                    <p className="text-sm font-medium text-[#3B2640] truncate">
                      {BUSINESS_INFO.instagramHandle}
                    </p>
                  </div>
                </div>
                {hasInstagramLink ? (
                  <a
                    href={BUSINESS_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-[#75417F] text-white text-xs font-semibold shrink-0"
                  >
                    Visit
                  </a>
                ) : (
                  <span className="px-3 py-1 rounded-full bg-[#EFE1F6] text-[#75417F] text-[11px] font-semibold shrink-0">
                    Editable Link
                  </span>
                )}
              </div>

              {/* Phone / WhatsApp */}
              <div className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-white border border-[#F8D9EC]">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#EFE1F6] text-[#75417F] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6380]">
                      Phone / WhatsApp
                    </p>
                    <a
                      href={`tel:${BUSINESS_INFO.whatsappDisplay.replace(/\s+/g, '')}`}
                      className="text-sm font-medium text-[#3B2640] hover:text-[#75417F] transition-colors truncate block"
                    >
                      {BUSINESS_INFO.whatsappDisplay}
                    </a>
                  </div>
                </div>
                {hasWhatsappNumber && (
                  <a
                    href={buildWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3.5 py-1.5 rounded-full bg-[#F8D9EC]/75 text-[#75417F] hover:bg-[#D9B5E8]/60 text-xs font-semibold shrink-0 transition-colors"
                  >
                    Chat
                  </a>
                )}
              </div>

              {/* Email Placeholder */}
              <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-white border border-[#F8D9EC]">
                <div className="w-10 h-10 rounded-xl bg-[#F8D9EC]/75 text-[#75417F] flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#7A6380]">
                    Email
                  </p>
                  <p className="text-sm font-medium text-[#3B2640] truncate">
                    {BUSINESS_INFO.emailDisplay}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Simple Cake Pre-Order Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 bg-[#FFF9F5] rounded-[2.2rem] p-6 sm:p-9 shadow-[var(--shadow-bakery)] border border-[#D9B5E8]/60"
          >
            <div className="flex items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="font-[var(--font-display)] text-2xl font-bold text-[#3B2640]">
                  Cake Pre-Order Enquiry
                </h3>
                <p className="text-sm text-[#7A6380] mt-1">
                  Share your dream cake details and send straight to WhatsApp.
                </p>
              </div>
              <Heart className="w-6 h-6 text-[#75417F] fill-[#F8D9EC] shrink-0" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-sm font-semibold text-[#3B2640] mb-1.5"
                  >
                    Your Name *
                  </label>
                  <input
                    id="enquiry-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="e.g. Ananya"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#D9B5E8]/70 text-[#3B2640] placeholder:text-[#7A6380]/60 focus:outline-none focus:ring-2 focus:ring-[#75417F]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-sm font-semibold text-[#3B2640] mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Your contact number"
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#D9B5E8]/70 text-[#3B2640] placeholder:text-[#7A6380]/60 focus:outline-none focus:ring-2 focus:ring-[#75417F]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="enquiry-cake"
                    className="block text-sm font-semibold text-[#3B2640] mb-1.5"
                  >
                    Cake & Flavour
                  </label>
                  <select
                    id="enquiry-cake"
                    name="cakeChoice"
                    value={formData.cakeChoice}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#D9B5E8]/70 text-[#3B2640] focus:outline-none focus:ring-2 focus:ring-[#75417F]"
                  >
                    {!CAKE_OPTIONS.includes(formData.cakeChoice) && formData.cakeChoice && (
                      <option value={formData.cakeChoice}>{formData.cakeChoice}</option>
                    )}
                    {CAKE_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-date"
                    className="block text-sm font-semibold text-[#3B2640] mb-1.5"
                  >
                    Celebration Date
                  </label>
                  <input
                    id="enquiry-date"
                    name="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-2xl bg-white border border-[#D9B5E8]/70 text-[#3B2640] focus:outline-none focus:ring-2 focus:ring-[#75417F]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-notes"
                  className="block text-sm font-semibold text-[#3B2640] mb-1.5"
                >
                  Message on Cake / Custom Theme Ideas
                </label>
                <textarea
                  id="enquiry-notes"
                  name="notes"
                  rows={3}
                  value={formData.notes}
                  onChange={handleChange}
                  placeholder="Share preferred colours, floral design, name on cake, or delivery area in Vijayawada..."
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-[#D9B5E8]/70 text-[#3B2640] placeholder:text-[#7A6380]/60 focus:outline-none focus:ring-2 focus:ring-[#75417F]"
                />
              </div>

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#75417F] text-white font-semibold shadow-lg shadow-[#75417F]/25 hover:bg-[#5B2F64] transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Prepare Order Enquiry</span>
              </button>
            </form>

            {/* Prepared Enquiry Result with 1-Click WhatsApp & Copy */}
            {submittedMessage && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 p-5 rounded-3xl bg-white border border-[#D9B5E8] shadow-sm"
              >
                <p className="font-[var(--font-hand)] text-xl font-bold text-[#75417F]">
                  Your sweet enquiry is ready! ♡
                </p>
                <pre className="mt-2 p-3.5 rounded-2xl bg-[#FFF9F5] border border-[#F8D9EC] text-xs sm:text-sm text-[#3B2640] whitespace-pre-wrap font-sans">
                  {submittedMessage}
                </pre>
                <div className="mt-4 flex flex-col sm:flex-row gap-3">
                  <a
                    href={buildWhatsAppUrl(submittedMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#75417F] text-white text-sm font-semibold hover:bg-[#5B2F64] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F8D9EC]/65 text-[#75417F] text-sm font-semibold hover:bg-[#D9B5E8]/60 transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    <span>{copied ? 'Copied!' : 'Copy Details'}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
