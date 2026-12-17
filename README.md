# ELLITE Consultancy — Corporate Website

Corporate, SEO-first website for **ELLITE Consultancy (Hospital Division)** — healthcare quality management, NABH accreditation consultancy, Outsourced Quality Department, documentation, and staff training across Mumbai and India.

## Chosen Tech Stack

- **Next.js 16 (App Router) + React + TypeScript**: Delivers server-rendered / statically generated HTML for immediate crawlability, built-in `Metadata` API, `sitemap.ts`, `robots.ts`, `next/font/google` (`Manrope` & `Inter`), and `next/image` optimisation.
- **Tailwind CSS v4**: Lightweight utility styling bound to the ELLITE brand palette (`#102C3A`, `#E9F0EF`, `#C7A76C`, `#FAFBFA`, `#263238`) with minimal CSS bundle size.
- **Structured Local Content (`src/data/`)**: Typed TypeScript modules for services and editorial articles so pages compile statically with zero database or CMS overhead.
- **Serverless Route Handler (`src/app/api/enquiry/route.ts`)**: Validates enquiries, enforces honeypot and IP rate limiting, and dispatches notifications via Resend (`RESEND_API_KEY`) or a configurable webhook (`ENQUIRY_WEBHOOK_URL`).

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure values:
   - `NEXT_PUBLIC_SITE_URL` (production domain with HTTPS)
   - `NEXT_PUBLIC_GA_MEASUREMENT_ID` / `NEXT_PUBLIC_GTM_ID` (analytics)
   - `NEXT_PUBLIC_GSC_VERIFICATION` / `NEXT_PUBLIC_BING_VERIFICATION` (webmaster tools)
   - `RESEND_API_KEY` or `ENQUIRY_WEBHOOK_URL` (email notifications for enquiries)
3. Run locally:
   ```bash
   npm run dev
   ```
4. Build and start for production:
   ```bash
   npm run build
   npm start
   ```

## SEO & Analytics Checklist

- Canonical URLs, Open Graph metadata, and Schema.org JSON-LD (`Organization`, `LocalBusiness`, `Service`, `BreadcrumbList`, `FAQPage`, `Article`) are built into every route.
- Automatic `sitemap.xml` (`/sitemap.xml`) and `robots.txt` (`/robots.txt`).
- Security headers (`Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) configured in `next.config.ts`.
