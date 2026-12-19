# PayerMD Website Revamp (`payermd.net`)

Enterprise Healthcare Revenue Cycle Management (RCM) web platform built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Supabase (PostgreSQL)** — styled with CureMD-inspired visual hierarchy and PayerMD's brand color palette.

## Features

- **100% Content Migration**: All 35 live pages from `payermd.net` extracted into `src/data/site-content.json` and statically generated (SSG) with exact URL slug preservation.
- **Brand Identity & Design System**: Primary Navy (`#002657`), Cobalt Blue (`#0066CC`), Vibrant Teal (`#00A3A6`), Aqua (`#14C4C0`), and Ice Tint (`#F4F8FB`) with `Plus Jakarta Sans` via `next/font/google`.
- **Ultra-Fast Architecture**: Server Components by default, prioritized LCP hero visual (`AVIF`/`WebP`), zero layout shift (`CLS = 0`), and minimal client-side JavaScript.
- **CureMD-Style Mega-Menu & Responsive Drawer**: Sticky blurred header, multi-column dropdowns, keyboard (`Escape`) and WCAG 2.1 AA support.
- **Supabase Lead Forms**: Serverless `/api/demo` and `/api/contact` endpoints backed by Row-Level-Security (RLS) PostgreSQL tables.
- **Technical SEO**: Dynamic `generateMetadata()`, `sitemap.xml`, `robots.txt`, and `Organization`, `BreadcrumbList`, and `FAQPage` JSON-LD schemas.

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure Supabase (optional for local preview, required for production persistence)**:
   - Copy `.env.local.example` to `.env.local` and paste your Supabase Project URL and keys.
   - Run `supabase/schema.sql` in your Supabase SQL Editor to create `demo_requests`, `contact_inquiries`, and `resource_leads` tables with RLS enabled.

3. **Run development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

4. **Production build**:
   ```bash
   npm run build
   npm start
   ```

