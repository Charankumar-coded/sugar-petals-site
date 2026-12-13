# Sugar Petals by Likhi — Homemade Cake Portfolio

**Tagline:** *Homemade with Love ♡*  
**Location:** Vijayawada, Andhra Pradesh, India

A modern, mobile-first React + Tailwind CSS + Framer Motion portfolio website designed for **Sugar Petals by Likhi**.

## Tech Stack
- React.js (Vite)
- Tailwind CSS v4
- Framer Motion
- Lucide React

## Easy Client Customization

All editable content lives in one file: `src/data/bakeryData.js`.

1. **WhatsApp Number & Social Links:**
   - Open `src/data/bakeryData.js`.
   - Set `BUSINESS_INFO.whatsappNumber` (e.g. `'919876543210'`).
   - Update `BUSINESS_INFO.instagramHandle`, `BUSINESS_INFO.instagramUrl`, `BUSINESS_INFO.emailDisplay`, and `BUSINESS_INFO.phoneDisplay`.
2. **Menu Prices & Flavours:**
   - Update `BIRTHDAY_MENU.items` or `BENTO_MENU.price` in `src/data/bakeryData.js`.
3. **Replacing Placeholder Cake Photos:**
   - Add your real cake photos into `public/images/cakes/`.
   - Update the image paths in `HERO_SHOWCASE` and `CAKE_GALLERY` inside `src/data/bakeryData.js`.

## Running Locally

```bash
npm install
npm run dev
```

To build for production:

```bash
npm run build
```
