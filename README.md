# Dhanush Pallan — Web Applications, Web Pages & Card Design Studio

A minimal, responsive web presence showcasing freelance web applications, web pages, and print-ready business or QR card designs—built with a zero-backend direct email draft workflow.

**Live Site:** [digitalstudio266.vercel.app](https://digitalstudio266.vercel.app/)  
**Full Portfolio:** [dhanush266.vercel.app](https://dhanush266.vercel.app/)

---

## Overview

This repository powers a focused digital work studio built for independent professionals and businesses. Instead of bloated forms or third-party booking widgets, visitors can inspect live web deliverables, review card design specs, and launch a pre-structured email draft directly in their mail client.

### Key Features

- **Minimal Editorial Interface:** Dark monochrome layout (`#070707` ground, `#101010` surfaces) with a floating glassmorphism header and full-screen mobile slide-down navigation.
- **Interactive Work Inspector:** Filterable showcase (`All`, `Web Apps & Pages`, `Card Designs`) featuring live deployments alongside an interactive card spec preview modal.
- **Zero-Backend Email Draft Builder:** Dynamically composes an encoded `mailto:` inquiry with selected work type, client/brand name, target timeline, and project notes—plus a one-click clipboard copy fallback.
- **Defense-in-Depth Security Hygiene:** Configured with HTTP security headers in `vercel.json` (`Content-Security-Policy`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, and `Permissions-Policy`), safe URL validation, and `rel="noopener noreferrer"` on external links.
- **Social & Search Metadata:** Includes canonical URL, Open Graph, and Twitter/X Card preview tags for clean sharing across WhatsApp, LinkedIn, and social platforms.

---

## Tech Stack

- **Frontend:** Semantic HTML5, Modern CSS3 (Grid, Flexbox, Custom Properties), Vanilla JavaScript (ES6+)
- **Typography:** Inter, Space Mono, Anton (Google Fonts)
- **Hosting & Security:** Vercel Static Deployment with custom response headers (`vercel.json`)

---

## Project Structure

```text
├── index.html          # Main page markup, SEO/Open Graph meta tags, and preview modal
├── styles.css          # Monochrome design system, responsive grids, and mobile drawer styles
├── script.js           # Work inspector, filter logic, modal controls, and mailto draft builder
├── vercel.json         # HTTP security headers (CSP, X-Frame-Options, Referrer-Policy, etc.)
└── assets/
    └── hero-portrait.jpeg   # Social preview (Open Graph / Twitter Card) image
