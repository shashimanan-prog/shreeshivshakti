# Shree Shiv Shakti – Transforming Your Home

Premium, fully responsive interior decoration & furnishing website built with **React.js + Vite.js + JavaScript (ES6+) + Tailwind CSS + Framer Motion + Lucide Icons**, paired with a secure **Node.js + Express** backend API for product management, gallery uploads, enquiries, Google Places review proxying and admin authentication.

## Business Details
- **Brand:** Shree Shiv Shakti – Transforming Your Home
- **Showroom:** C-394, Ramphal Chowk Road, Block C, Palam Extension, Sector 7, Dwarka, New Delhi – 110077, India
- **Phone / WhatsApp:** +91 97115 55675
- **Service Area:** Delhi NCR (Dwarka, Palam, Janakpuri, Uttam Nagar, Najafgarh, South Delhi, West Delhi, Gurugram, Noida, Greater Noida, Ghaziabad, Faridabad)

---

## Tech Stack
- **Frontend:** React 18, Vite 5, JavaScript (ES6+ — zero TypeScript), Tailwind CSS 3, React Router DOM 6, Framer Motion, Lucide React
- **Backend (`server/`):** Node.js, Express, Nodemailer (optional SMTP alerts), persistent JSON storage (`server/data/db.json`) + local image uploads (`server/uploads/`), plus optional Supabase PostgreSQL schema (`server/supabase-schema.sql`)

---

## Quick Start

### 1. Prerequisites
Install **Node.js 18+** (includes `npm`): https://nodejs.org/

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
1. Copy `.env.example` to `.env` (optional for local dev — Vite automatically proxies `/api` and `/uploads` to `http://localhost:5000`).
2. Copy `server/.env.example` to `server/.env` and set strong credentials:
   ```env
   ADMIN_USERNAME=admin
   ADMIN_PASSWORD=ReplaceWithYourStrongPassword!
   ```
   *(Admin credentials are verified strictly server-side using `crypto.scryptSync` + timing-safe compare — never embedded in frontend JavaScript.)*

### 4. Run Frontend + Backend Together
```bash
npm run dev:all
```
- Website: http://localhost:5173
- Backend API: http://localhost:5000/api/health
- Admin Portal: http://localhost:5173/admin

Or run separately:
```bash
npm run server   # Express backend
npm run dev      # Vite frontend
```

### 5. Production Build
```bash
npm run build
npm run preview
```

### 6. Ready-to-Upload Static HTML Structure (`docs/`)
A complete, pre-built static **HTML / CSS / JS / Images** version of the website lives in [`docs/`](docs/):
- Rebuild it anytime with:
  ```bash
  npm run build:html
  ```
- Uses relative asset paths (`./assets/...`, `./logo.png`) and hash routing (`#/products`, `#/gallery`, `#/contact`), so you can:
  - **GitHub Pages (no build needed):** Repo **Settings → Pages → Source: Deploy from a branch → `main` / `/docs`**.
  - **Hostinger / cPanel / GoDaddy / Apache:** Upload the **contents of `docs/`** directly into `public_html/`.
  - **Netlify / Vercel / Cloudflare Pages:** Connect the repo with `npm run build` → `dist` (or deploy `docs/` directly).
- The full editable React + Vite source (`src/`) and Express backend (`server/`) remain intact.

### 7. Web Hosting Deployment
This project is pre-configured for all major hosting platforms (with SPA deep-link fallback so refreshing `/products`, `/gallery`, `/contact`, etc. never returns a 404):

- **GitHub Pages (automatic):** Push to `main` — [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) builds with `VITE_BASE_PATH=/shreeshivshakti/` and deploys automatically. In GitHub repo **Settings → Pages → Source**, choose **GitHub Actions**. (`public/404.html` + `index.html` preserve deep links.)
- **Netlify / Cloudflare Pages:** Connect the repo with build command `npm run build` and publish directory `dist`. (`public/_redirects` handles SPA routing.)
- **Vercel:** Import the repo directly — `vercel.json` handles SPA rewrites automatically.
- **Hostinger / cPanel / Apache Shared Hosting:** Run `npm run build` locally and upload the **contents of `dist/`** (including hidden `.htaccess`) into `public_html/`. **Do NOT upload the root `index.html`** directly (the root file is Vite source code).
- **Single-Server Node.js (Render / Railway / VPS):** Run `npm run build && npm run server` — Express serves both `/api/*` and the compiled `dist/` frontend from one port.

*(Note: For full backend features like `/admin` uploads and database enquiries on static hosts like GitHub Pages / Netlify / Vercel, deploy `server/` separately and set `VITE_API_BASE_URL` before building.)*

---

## Key Features Included
- **All Pages Implemented:** Home, About Us, Products Catalogue (11 categories), Product Details, Services (12 Delhi NCR services), Project Gallery (masonry grid, zoomable lightbox, mobile swipe, Before/After slider), Our Work, Customer Reviews, Contact Us, Privacy Policy, and Admin Dashboard (`/admin`).
- **Interactive Product Catalogue:** Instant search, URL-synced category filters, quick-view modal with image carousel & zoom, related products, and auto-filled WhatsApp enquiries (zero invented prices or warranties).
- **Authentic Reviews & Maps:** Verified Google Business Profile link and rating summary (`4.7 / 5 · 38 reviews` reference) with an optional server-side Google Places API proxy (`/api/reviews`). **No fabricated testimonials.**
- **Honest Enquiry Handling:** Full validation (name, Indian mobile number, email, locality, interest, message, optional reference photo upload). Shows success *only* after backend persistence; offers direct WhatsApp fallback if the backend is offline.
- **Mobile Ready:** Sticky bottom `Call | WhatsApp | Enquire` bar, floating WhatsApp button, collapsible menu drawer, swipeable hero & lightbox, tested layouts from 320px to 2560px.
- **SEO Ready:** Page-level titles/meta/OG/canonical tags (`useSEO`), `LocalBusiness`/`InteriorDesigner` JSON-LD schema (no fake review schema), `public/robots.txt`, and `public/sitemap.xml`.

---

## Remaining Optional Integrations
Configure these inside `server/.env` whenever ready:
1. **Google Places API** (`GOOGLE_PLACES_API_KEY`, `GOOGLE_PLACE_ID`) — enables live authorized Google reviews on `/reviews` and Home.
2. **Email Alerts (SMTP)** (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_NOTIFY_EMAIL`) — sends instant email notifications whenever a customer submits an enquiry.
3. **Production Database (Supabase / MongoDB)** — ready-to-run PostgreSQL schema is provided in `server/supabase-schema.sql`.
4. **Replace Real Photos:**
   - Upload real completed Shree Shiv Shakti site photos from `/admin` → **Gallery** (select `Actual Completed Shree Shiv Shakti Project`).
   - Categories *Artificial Grass* and *Pamphlet Printing* currently include bespoke architectural vector illustrations (`cat-artificial-grass.svg`, `cat-pamphlet.svg`) so no external broken URLs or duplicate wallpaper photos are used; replace them anytime with real showroom photos via `/admin` (or drop images into `src/assets/images/`).
