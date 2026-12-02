# FLASHLYY — Photography & Videography

Official studio website for **FLASHLYY — Photography & Videography**, built with React, TypeScript, Vite, Tailwind CSS, GSAP (`ScrollTrigger`), Lenis smooth scrolling, and Framer Motion.

## Overview

- **Brand Identity:** Preserved original FLASHLYY calligraphic monogram and lockup across the intro veil, sticky navigation bar, and dark footer.
- **Visual Direction:** Warm ivory (`#F5F3EF`), soft beige (`#EAE5DD`), deep charcoal (`#191919`), muted grey (`#77736D`), champagne gold (`#B99A6B`), and rich black (`#111111`), paired with `Cormorant Garamond` and `Manrope`.
- **Service Categories:**
  1. iPhone Photography & Videography
  2. Camera Photography + iPhone Videography *(Featured Combination)*
  3. Camera Photography & Videography
- **Portfolio & Lightbox:** Filterable editorial gallery (`ALL`, `WEDDINGS`, `CANDID MOMENTS`, `CEREMONIES`, `CINEMATIC STORIES`) with a keyboard-accessible fullscreen lightbox viewer.
- **Direct WhatsApp Enquiry:** Package CTAs, studio enquiry links, and a validated event enquiry form wired directly to WhatsApp (`+91 7975394745`).

## Tech Stack

- React 19 + TypeScript
- Vite 8 + Tailwind CSS v4
- GSAP + ScrollTrigger
- Lenis Smooth Scroll
- Framer Motion + Lucide React

## Project Structure

```text
src/
  assets/images/     # Brand logos and WebP photography assets
  components/        # UI sections (Navbar, Hero, About, Packages, Portfolio, FAQ, Contact, Footer)
  data/              # Structured package, portfolio, FAQ, value pillar, and testimonial slot data
  hooks/             # Lenis smooth scroll and reduced-motion hooks
  styles/            # Tailwind v4 theme tokens and global styles
  utils/             # Direct WhatsApp URL builders
```

## Scripts

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Run linter
npm run lint

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```
