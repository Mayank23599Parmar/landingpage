# 🚀 PageCraft — Industry-Wise Landing Page Builder Platform

> A full-stack SaaS platform where businesses create, customize, and publish professional landing pages in minutes — no coding required.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Full User Flow](#full-user-flow)
  - [Phase 1: Auth — Register / Login](#phase-1-auth--register--login)
  - [Phase 2: Onboarding Steps (Multi-Step Form)](#phase-2-onboarding-steps-multi-step-form)
  - [Phase 3: Template Selection](#phase-3-template-selection)
  - [Phase 4: Editor — Drag, Drop, Customize](#phase-4-editor--drag-drop-customize)
  - [Phase 5: Publish & Public URL Generation](#phase-5-publish--public-url-generation)
  - [Phase 6: Payment & Plan Activation](#phase-6-payment--plan-activation)
  - [Phase 7: PDF Export](#phase-7-pdf-export)
- [Database Schema (MongoDB)](#database-schema-mongodb)
- [10 Industry Templates — Design Guide](#10-industry-templates--design-guide)
- [SEO Architecture](#seo-architecture)
- [Landing Page Sections](#landing-page-sections)
- [Drag & Drop Editor Architecture](#drag--drop-editor-architecture)
- [Color Customization System](#color-customization-system)
- [Image Handling Strategy](#image-handling-strategy)
- [Public URL & Sharing System](#public-url--sharing-system)
- [PDF Export](#pdf-export)
- [Project Folder Structure](#project-folder-structure)
- [Environment Variables](#environment-variables)
- [API Routes Reference](#api-routes-reference)
- [Getting Started](#getting-started)
- [Roadmap](#roadmap)

---

## Project Overview

**PageCraft** is a SaaS landing page builder tailored for Indian small businesses and professionals across all industries. Owners sign up, fill in their business details step by step, choose from 10 industry-relevant templates, customize everything visually, then publish a public landing page — shareable via WhatsApp, QR code, or any link.

**Core Value Propositions:**
- No coding. No designer needed.
- Industry-specific templates with proper animations.
- One-time lifetime plan at ₹1000.
- Auto-verified payment → instant access.
- Each page is fully SEO-optimized (meta tags, OG tags, structured data).
- Shareable via WhatsApp, QR code, or direct URL.
- PDF export of the landing page.
- Data stored as Shopify-style JSON in MongoDB.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Next.js 14 (App Router) |
| Styling | Tailwind CSS + Framer Motion |
| Drag & Drop | `@dnd-kit/core` + `@dnd-kit/sortable` |
| Backend | Next.js API Routes (Route Handlers) |
| Database | MongoDB (via Mongoose) |
| Auth | NextAuth.js (Email + Password, JWT sessions) |
| Image Storage | MongoDB (base64 compressed via `browser-image-compression`) |
| PDF Export | `html2pdf.js` or `puppeteer` (server-side) |
| Payment | Razorpay (auto-verify via webhook) |
| QR Code | `qrcode.react` |
| SEO | Next.js Metadata API + `next-sitemap` |
| Deployment | Vercel (frontend) + MongoDB Atlas |

---

## System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT (Next.js)                     │
│                                                             │
│  Auth Pages → Onboarding Steps → Template Gallery          │
│       → Editor (Left: Customize | Right: Preview)          │
│       → Publish → Public Landing Page                      │
└──────────────────────┬──────────────────────────────────────┘
                       │ API Calls
┌──────────────────────▼──────────────────────────────────────┐
│              Next.js API Routes (Route Handlers)            │
│                                                             │
│  /api/auth     /api/pages     /api/publish   /api/payment   │
└──────────────────────┬──────────────────────────────────────┘
                       │ Mongoose ODM
┌──────────────────────▼──────────────────────────────────────┐
│                     MongoDB Atlas                           │
│                                                             │
│  users  │  pages (JSON)  │  templates  │  payments         │
└─────────────────────────────────────────────────────────────┘
```

**Public Landing Page Route:**
```
pagecraft.in/p/{slug}   →   Dynamic Next.js page renders from MongoDB JSON
```

---

## Full User Flow

### Phase 1: Auth — Register / Login

**Route:** `/auth/register` | `/auth/login`

- Email + Password registration (hashed via bcrypt, stored in MongoDB).
- NextAuth.js manages session via JWT.
- After login → redirect to `/onboarding/step-1` if new user, else `/dashboard`.

**Login UI Features:**
- Clean split-screen: left brand panel, right form.
- "Continue with Email" flow (no social auth in MVP).
- Forgot password via email OTP (future).

---

### Phase 2: Onboarding Steps (Multi-Step Form)

**Route:** `/onboarding/step-[1-6]`

Progress saved to MongoDB at each step so users can resume. Each step is a "Next →" flow.

| Step | Fields Collected |
|---|---|
| **Step 1** | Full Name, Business Name, Email, WhatsApp Number |
| **Step 2** | Business Category (dropdown: Restaurant, Clinic, Salon, Retail, etc.) |
| **Step 3** | Services Offered (add up to 8 services with name + short description) |
| **Step 4** | Social Links (Instagram URL, Facebook URL, YouTube URL — all optional) |
| **Step 5** | About Us text, Founding Year, Team Size, Mission Statement |
| **Step 6** | Business Address, Google Maps Embed URL, Working Hours |

**UX Rules:**
- Each step validates before allowing "Next".
- Side progress bar shows completion %.
- Data auto-saved as draft on each step.
- Final step shows a summary card before proceeding to templates.

---

### Phase 3: Template Selection

**Route:** `/templates`

After onboarding, the system reads the user's **business category** and shows the **recommended template** first (highlighted with a "Best for You" badge), followed by all 10 templates.

**Template Display:**
- Full-page animated preview card (hover to see animation).
- Filter tabs: All | Animated | Simple | Professional | Bold.
- Industry badge on each template (e.g., "Works great for: Clinics, Salons").
- "Preview Full Page" button opens modal with real populated data.
- "Use This Template" → navigates to editor.

**The 10 Templates (see detailed breakdown below)**

---

### Phase 4: Editor — Drag, Drop, Customize

**Route:** `/editor/{pageId}`

**Layout: Split-Screen**

```
┌─────────────────────┬───────────────────────────────────────┐
│   LEFT PANEL        │        RIGHT PANEL (Live Preview)     │
│   (Customization)   │                                        │
│                     │  ┌─────────────────────────────────┐  │
│  📝 Content         │  │                                 │  │
│  🎨 Colors          │  │     Landing Page Preview        │  │
│  🖼 Images          │  │     (updates in real-time)      │  │
│  📐 Sections        │  │                                 │  │
│  🔠 Typography      │  │  Click any text to edit inline  │  │
│  ⚙️  Settings       │  │  Drag sections up/down          │  │
│                     │  └─────────────────────────────────┘  │
└─────────────────────┴───────────────────────────────────────┘
```

**Left Panel Tabs:**

1. **Content Tab** — Edit all text fields (business name, hero headline, about us, services, testimonials, contact info). Every field is a live-bound input.

2. **Colors Tab** — Primary color picker, secondary color picker, background color, text color. Presets: 6 popular industry color palettes suggested based on business type.

3. **Images Tab** — Upload logo (compressed to base64, stored in MongoDB), hero background image, service icons, team photos. Shows current image preview.

4. **Sections Tab** — Drag-and-drop reorder of all sections. Toggle visibility (show/hide each section). Add optional sections (FAQ, Gallery, Video embed).

5. **Typography Tab** — Choose from 5 font pairings. Adjust heading size (S/M/L/XL). Font preview updates live.

6. **Settings Tab** — Page title, meta description, slug (URL), favicon, social share image (OG image).

**Right Panel (Live Preview):**
- Mirrors actual public landing page.
- Click any text element → inline editing (contenteditable).
- Drag section dividers up/down to reorder.
- Device toggle: Desktop | Tablet | Mobile preview.
- "Full Preview" button: opens page in new tab at `/preview/{pageId}`.

---

### Phase 5: Publish & Public URL Generation

**Route:** After editor → "Publish" button

**Flow:**
1. Click **"Publish"** → system checks payment status.
2. If not paid → redirect to `/pricing`.
3. If paid → page status set to `published` in MongoDB.
4. A unique public URL is generated: `pagecraft.in/p/{custom-slug}` (or auto slug from business name).
5. **Share Sheet** appears with:
   - Copy link button.
   - WhatsApp deep-link: `https://wa.me/?text=Check+out+my+page+pagecraft.in/p/mybusiness`.
   - QR Code (scannable, downloadable as PNG).
   - Social share (Twitter, Facebook).

**Public Page Route:**
- `app/p/[slug]/page.tsx` — dynamic server component.
- Fetches JSON from MongoDB, renders the full landing page with the chosen template's styles and animations.
- Fully SEO-rendered (SSR, not client-side).

---

### Phase 6: Payment & Plan Activation

**Route:** `/pricing`

**Plan:**
- **Lifetime Plan — ₹1000** (one-time, unlimited use).
- What's included: 1 landing page, custom slug, SEO, WhatsApp sharing, QR code, PDF export, analytics (future).

**Payment Flow (Razorpay):**
1. Click "Buy Lifetime Plan".
2. Razorpay checkout opens (preloaded with user's name, email, WhatsApp).
3. User pays.
4. **Auto-verification**: Razorpay webhook hits `/api/payment/verify` → updates user's `isPaid: true` in MongoDB instantly.
5. No manual review. Owner gets access the moment payment succeeds.
6. **QR Code generated** for the payment receipt (optional download).
7. Success screen shows animated confirmation + "Go to Editor" button.

---

### Phase 7: PDF Export

**Route:** Button inside editor/dashboard

**Two modes:**
1. **Client-side:** `html2pdf.js` captures the live preview DOM → generates PDF in browser.
2. **Server-side (higher quality):** POST to `/api/export/pdf` → Puppeteer headless renders the public URL → returns PDF file.

**PDF includes:**
- All landing page sections exactly as they appear on web.
- Header with business name + logo.
- Page numbers in footer.
- Clean print-optimized CSS (`@media print` styles).

---

## Database Schema (MongoDB)

### `users` Collection

```json
{
  "_id": "ObjectId",
  "email": "owner@business.com",
  "passwordHash": "bcrypt_hash",
  "name": "Raj Patel",
  "whatsapp": "9876543210",
  "isPaid": true,
  "planActivatedAt": "2024-01-15T10:30:00Z",
  "createdAt": "2024-01-10T08:00:00Z",
  "onboardingComplete": true,
  "currentPageId": "ObjectId"
}
```

### `pages` Collection (Shopify-style JSON pageData)

```json
{
  "_id": "ObjectId",
  "userId": "ObjectId",
  "slug": "raj-dental-clinic",
  "status": "published",
  "templateId": "template_03_medical",
  "createdAt": "2024-01-15T10:00:00Z",
  "updatedAt": "2024-01-16T14:20:00Z",
  "seo": {
    "title": "Raj Dental Clinic — Best Dentist in Ahmedabad",
    "description": "Advanced dental care with 15+ years experience. Book your appointment today.",
    "keywords": ["dentist ahmedabad", "dental clinic", "teeth whitening"],
    "ogImage": "base64_compressed_image_string",
    "canonicalUrl": "https://pagecraft.in/p/raj-dental-clinic"
  },
  "settings": {
    "primaryColor": "#2563EB",
    "secondaryColor": "#10B981",
    "backgroundColor": "#FFFFFF",
    "fontPairing": "raleway_lato",
    "favicon": "base64_string"
  },
  "sections": [
    {
      "id": "header",
      "type": "header",
      "visible": true,
      "order": 1,
      "data": {
        "logo": "base64_compressed_image",
        "businessName": "Raj Dental Clinic",
        "tagline": "Your Smile, Our Priority",
        "navLinks": ["Services", "About", "Contact"],
        "ctaText": "Book Appointment",
        "ctaPhone": "9876543210"
      }
    },
    {
      "id": "hero",
      "type": "hero",
      "visible": true,
      "order": 2,
      "data": {
        "headline": "Advanced Dental Care You Can Trust",
        "subheadline": "15+ years of experience • 5000+ happy patients • Painless treatment",
        "backgroundImage": "base64_compressed_image",
        "ctaText": "Book Free Consultation",
        "ctaLink": "https://wa.me/919876543210"
      }
    },
    {
      "id": "services",
      "type": "services",
      "visible": true,
      "order": 3,
      "data": {
        "heading": "Our Services",
        "items": [
          { "icon": "tooth", "title": "Teeth Whitening", "description": "Professional whitening in 60 minutes" },
          { "icon": "braces", "title": "Orthodontics", "description": "Invisible aligners & traditional braces" }
        ]
      }
    },
    {
      "id": "about",
      "type": "about",
      "visible": true,
      "order": 4,
      "data": {
        "heading": "About Us",
        "body": "Founded in 2009, Raj Dental Clinic has been...",
        "image": "base64_compressed_image",
        "stats": [
          { "value": "15+", "label": "Years Experience" },
          { "value": "5000+", "label": "Happy Patients" },
          { "value": "4.9★", "label": "Google Rating" }
        ],
        "foundedYear": 2009,
        "teamSize": "8 professionals"
      }
    },
    {
      "id": "testimonials",
      "type": "testimonials",
      "visible": true,
      "order": 5,
      "data": {
        "heading": "What Our Patients Say",
        "items": [
          { "name": "Priya S.", "text": "Best dental experience ever!", "rating": 5, "avatar": null }
        ]
      }
    },
    {
      "id": "social",
      "type": "social",
      "visible": true,
      "order": 6,
      "data": {
        "instagram": "https://instagram.com/rajdentalclinic",
        "facebook": "https://facebook.com/rajdentalclinic",
        "youtube": null
      }
    },
    {
      "id": "map",
      "type": "map",
      "visible": true,
      "order": 7,
      "data": {
        "address": "Shop 4, Navrangpura, Ahmedabad, Gujarat 380009",
        "googleMapsEmbed": "https://maps.google.com/embed?...",
        "workingHours": "Mon–Sat: 9am–7pm | Sun: Closed"
      }
    },
    {
      "id": "contact",
      "type": "contact",
      "visible": true,
      "order": 8,
      "data": {
        "phone": "9876543210",
        "email": "raj@dentalclinic.com",
        "whatsapp": "9876543210",
        "formEnabled": true
      }
    },
    {
      "id": "footer",
      "type": "footer",
      "visible": true,
      "order": 9,
      "data": {
        "copyright": "© 2024 Raj Dental Clinic. All rights reserved.",
        "poweredBy": "Built with PageCraft"
      }
    }
  ]
}
```

---

## 10 Industry Templates — Design Guide

Each template is a React component family in `/templates/{templateId}/`. All share the same JSON data structure but render with completely different aesthetics, animations, and layouts.

### Template 01 — `template_classic_professional`
- **Style:** Clean, corporate, trust-focused
- **Industries:** Law firms, CA offices, Consultants, Finance
- **Colors:** Navy Blue + Gold
- **Font:** Playfair Display (headings) + Source Serif (body)
- **Animation:** Subtle fade-in on scroll, no flashy effects
- **Layout:** Single column, lots of whitespace, serif typography
- **Unique Feature:** Timeline section for company history

### Template 02 — `template_bold_modern`
- **Style:** High contrast, big typography, energetic
- **Industries:** Gyms, Sports, Youth brands, Events
- **Colors:** Black + Electric Yellow
- **Font:** Bebas Neue (headings) + DM Sans (body)
- **Animation:** Text split animation on hero, parallax background
- **Layout:** Full-width sections, diagonal dividers, oversized numbers
- **Unique Feature:** Before/after slider for gym transformations

### Template 03 — `template_soft_medical`
- **Style:** Clean, calming, trustworthy
- **Industries:** Clinics, Hospitals, Dental, Physiotherapy, Pharmacies
- **Colors:** Sky Blue + White + Mint Green
- **Font:** Nunito (headings) + Lato (body)
- **Animation:** Gentle float animations on icons, smooth scroll reveals
- **Layout:** Card-based services, circular team photos, soft shadows
- **Unique Feature:** Appointment booking CTA with WhatsApp deep-link

### Template 04 — `template_warm_restaurant`
- **Style:** Earthy, appetizing, cozy
- **Industries:** Restaurants, Cafes, Bakeries, Food delivery, Catering
- **Colors:** Deep Brown + Warm Cream + Orange Accent
- **Font:** Cormorant Garamond (headings) + Karla (body)
- **Animation:** Menu items slide up, hero image slow zoom, food gallery mosaic
- **Layout:** Full-screen hero, horizontal menu scroll, Instagram feed grid
- **Unique Feature:** "Today's Special" highlight card + Zomato/Swiggy link buttons

### Template 05 — `template_glamour_beauty`
- **Style:** Luxurious, feminine, aspirational
- **Industries:** Salons, Spas, Beauty parlours, Bridal, Makeup artists
- **Colors:** Rose Gold + Soft Black + Cream White
- **Font:** Italiana (headings) + Raleway (body)
- **Animation:** Shimmer effect on headings, image hover zoom with overlay
- **Layout:** Asymmetric two-column sections, before/after gallery, floating testimonial cards
- **Unique Feature:** Services with price list built in

### Template 06 — `template_tech_startup`
- **Style:** Dark mode, futuristic, sleek
- **Industries:** IT companies, App developers, Digital agencies, SaaS
- **Colors:** Dark Charcoal + Purple/Cyan gradient
- **Font:** Space Grotesk (headings) + IBM Plex Sans (body)
- **Animation:** Gradient mesh background, typing animation on hero, particle dots
- **Layout:** Dark background, glassmorphism cards, grid-based services
- **Unique Feature:** Tech stack icons section, case studies card

### Template 07 — `template_real_estate`
- **Style:** Premium, sophisticated, aspirational
- **Industries:** Real estate agents, Builders, Interior designers, Architects
- **Colors:** Charcoal + Champagne Gold + Off-White
- **Font:** Libre Baskerville (headings) + Montserrat (body)
- **Animation:** Fade-up property cards, map pin bounce, hero parallax
- **Layout:** Wide hero with overlay text, property card grid, location map prominent
- **Unique Feature:** Featured properties section (up to 4 listing cards)

### Template 08 — `template_vibrant_retail`
- **Style:** Colorful, playful, high-energy shopping vibe
- **Industries:** Clothing stores, Gift shops, Electronics retail, Toy stores
- **Colors:** Bright Coral + Teal + White
- **Font:** Poppins (headings) + Open Sans (body)
- **Animation:** Product card bounce on hover, sale badge pulse, hero banner carousel
- **Layout:** Product grid, offer banners, WhatsApp order CTA prominent
- **Unique Feature:** "Top Products" section with image + price (no cart, WhatsApp order)

### Template 09 — `template_minimal_creative`
- **Style:** Ultra-minimal, portfolio-style, artistic
- **Industries:** Photographers, Designers, Artists, Freelancers, Writers
- **Colors:** Pure White + Black + Single accent (user-chosen)
- **Font:** Libre Franklin (headings) + Merriweather (body)
- **Animation:** Masonry gallery with stagger, horizontal scroll project showcase
- **Layout:** Full-screen portfolio grid, minimal nav, huge imagery
- **Unique Feature:** Work/Portfolio gallery section (masonry layout)

### Template 10 — `template_education_coaching`
- **Style:** Friendly, motivational, structured
- **Industries:** Coaching centres, Tutors, Schools, Online courses, Skill training
- **Colors:** Deep Blue + Energetic Orange + White
- **Font:** Josefin Sans (headings) + Nunito (body)
- **Animation:** Counter animation (students taught, success rate), icon bounce, progress bars
- **Layout:** Stats banner, course cards, instructor profile, success stories
- **Unique Feature:** Batch schedule table + enrollment WhatsApp CTA

---

## SEO Architecture

Every published landing page at `/p/{slug}` gets full SSR SEO:

```typescript
// app/p/[slug]/page.tsx
export async function generateMetadata({ params }): Promise<Metadata> {
  const page = await getPageBySlug(params.slug);
  return {
    title: page.seo.title,
    description: page.seo.description,
    keywords: page.seo.keywords,
    openGraph: {
      title: page.seo.title,
      description: page.seo.description,
      images: [page.seo.ogImage],
      url: page.seo.canonicalUrl,
      type: 'website',
    },
    twitter: { card: 'summary_large_image', ... },
    alternates: { canonical: page.seo.canonicalUrl },
  };
}
```

**Structured Data (JSON-LD):** Each page injects `LocalBusiness` schema:

```json
{
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "name": "Raj Dental Clinic",
  "address": { "@type": "PostalAddress", "addressLocality": "Ahmedabad" },
  "telephone": "+919876543210",
  "url": "https://pagecraft.in/p/raj-dental-clinic"
}
```

**Sitemap:** `/sitemap.xml` auto-generated via `next-sitemap` including all published page slugs.

**Robots.txt:** `/robots.txt` allows all published pages, disallows editor/dashboard routes.

---

## Landing Page Sections

| Section | Component | Description |
|---|---|---|
| Header | `<HeaderSection>` | Logo, business name, nav links, CTA button |
| Hero | `<HeroSection>` | Full-screen headline, subtext, background image, CTA |
| Services | `<ServicesSection>` | Icon + title + description cards (up to 8) |
| About Us | `<AboutSection>` | Text + image + stats counters |
| Testimonials | `<TestimonialsSection>` | Star ratings, quote cards, auto-carousel |
| Gallery | `<GallerySection>` | Image grid (optional section) |
| Map & Location | `<MapSection>` | Google Maps embed + address + hours |
| Social Links | `<SocialSection>` | Instagram / Facebook / YouTube buttons |
| Contact | `<ContactSection>` | Phone, email, WhatsApp button, optional form |
| Footer | `<FooterSection>` | Copyright, powered-by, quick links |

---

## Drag & Drop Editor Architecture

Using `@dnd-kit/sortable` for section reordering:

```typescript
// Left panel: Sections Tab
<DndContext onDragEnd={handleDragEnd}>
  <SortableContext items={sectionOrder}>
    {sections.map(section => (
      <SortableSection key={section.id} section={section}
        onToggleVisibility={toggle}
      />
    ))}
  </SortableContext>
</DndContext>
```

**Inline Text Editing in Preview:**
```typescript
// Right panel: clicking any text triggers inline edit
<div
  contentEditable
  suppressContentEditableWarning
  onBlur={(e) => updateField(sectionId, fieldKey, e.target.innerText)}
  className="outline-dashed outline-2 outline-blue-400 focus:outline-blue-600"
>
  {fieldValue}
</div>
```

**State Management:** Zustand store holds `pageData` (the full JSON). Every edit dispatches an action. Debounced auto-save (2s) POSTs to `/api/pages/{pageId}`.

---

## Color Customization System

```typescript
// CSS variables injected dynamically into the preview iframe/wrapper
const applyColors = (primary: string, secondary: string) => {
  document.documentElement.style.setProperty('--color-primary', primary);
  document.documentElement.style.setProperty('--color-secondary', secondary);
};

// All template components use CSS variables
// e.g.: className="bg-[var(--color-primary)] text-white"
```

**Popular Palettes (shown as presets per industry):**
- Medical: `#2563EB` / `#10B981`
- Restaurant: `#92400E` / `#F59E0B`
- Beauty: `#BE185D` / `#F9A8D4`
- Tech: `#7C3AED` / `#06B6D4`
- Education: `#1D4ED8` / `#F97316`

---

## Image Handling Strategy

**Upload → Compress → Base64 → MongoDB**

```typescript
import imageCompression from 'browser-image-compression';

const compressImage = async (file: File): Promise<string> => {
  const compressed = await imageCompression(file, {
    maxSizeMB: 0.3,       // 300KB max
    maxWidthOrHeight: 1280,
    useWebWorker: true,
  });
  return new Promise(resolve => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result as string);
    reader.readAsDataURL(compressed);
  });
};
```

Images stored in `sections[].data.image` as `data:image/jpeg;base64,...` strings.

---

## Public URL & Sharing System

**Slug Generation:**
```typescript
const generateSlug = (businessName: string): string => {
  return businessName.toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 50);
};
// "Raj Dental Clinic" → "raj-dental-clinic"
// If taken: "raj-dental-clinic-2"
```

**WhatsApp Share URL:**
```typescript
const whatsappShare = `https://wa.me/?text=${encodeURIComponent(
  `Check out ${businessName}'s page: https://pagecraft.in/p/${slug}`
)}`;
```

**QR Code:**
```tsx
import QRCode from 'qrcode.react';
<QRCode value={`https://pagecraft.in/p/${slug}`} size={256} />
```

---

## PDF Export

**Client-side (instant):**
```typescript
import html2pdf from 'html2pdf.js';

const exportPDF = () => {
  const element = document.getElementById('landing-page-preview');
  html2pdf().set({
    margin: 0,
    filename: `${businessName}-landing-page.pdf`,
    image: { type: 'jpeg', quality: 0.95 },
    html2canvas: { scale: 2, useCORS: true },
    jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
  }).from(element).save();
};
```

**Server-side (higher fidelity via Puppeteer):**
```
POST /api/export/pdf
Body: { slug: "raj-dental-clinic" }
→ Puppeteer renders https://pagecraft.in/p/{slug}
→ Returns PDF buffer
→ Client downloads as file
```

---

## Project Folder Structure

```
pagecraft/
├── app/
│   ├── (auth)/
│   │   ├── login/page.tsx
│   │   └── register/page.tsx
│   ├── onboarding/
│   │   └── step-[step]/page.tsx
│   ├── templates/
│   │   └── page.tsx                    ← Template gallery
│   ├── editor/
│   │   └── [pageId]/page.tsx           ← Editor (split-screen)
│   ├── dashboard/
│   │   └── page.tsx
│   ├── pricing/
│   │   └── page.tsx
│   ├── p/
│   │   └── [slug]/
│   │       ├── page.tsx                ← Public landing page (SSR)
│   │       └── loading.tsx
│   └── api/
│       ├── auth/[...nextauth]/route.ts
│       ├── pages/
│       │   ├── route.ts                ← GET all, POST create
│       │   └── [pageId]/route.ts       ← GET, PUT, DELETE
│       ├── publish/[pageId]/route.ts
│       ├── payment/
│       │   ├── create-order/route.ts
│       │   └── verify/route.ts         ← Razorpay webhook
│       └── export/
│           └── pdf/route.ts
│
├── components/
│   ├── editor/
│   │   ├── LeftPanel.tsx
│   │   ├── RightPanel.tsx
│   │   ├── tabs/
│   │   │   ├── ContentTab.tsx
│   │   │   ├── ColorsTab.tsx
│   │   │   ├── ImagesTab.tsx
│   │   │   ├── SectionsTab.tsx
│   │   │   └── SettingsTab.tsx
│   │   └── SortableSection.tsx
│   ├── sections/                       ← All landing page section components
│   │   ├── HeaderSection.tsx
│   │   ├── HeroSection.tsx
│   │   ├── ServicesSection.tsx
│   │   ├── AboutSection.tsx
│   │   ├── TestimonialsSection.tsx
│   │   ├── MapSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── FooterSection.tsx
│   └── ui/                             ← Reusable UI components
│
├── templates/
│   ├── template_classic_professional/
│   │   ├── index.tsx                   ← Template wrapper (applies styles/fonts/animations)
│   │   └── styles.ts                   ← Template-specific Tailwind classes/CSS
│   ├── template_bold_modern/
│   ├── template_soft_medical/
│   ├── template_warm_restaurant/
│   ├── template_glamour_beauty/
│   ├── template_tech_startup/
│   ├── template_real_estate/
│   ├── template_vibrant_retail/
│   ├── template_minimal_creative/
│   └── template_education_coaching/
│
├── lib/
│   ├── mongodb.ts                      ← MongoDB connection
│   ├── models/
│   │   ├── User.ts
│   │   ├── Page.ts
│   │   └── Payment.ts
│   ├── store/
│   │   └── editorStore.ts              ← Zustand store for editor state
│   └── utils/
│       ├── slugify.ts
│       ├── imageCompress.ts
│       └── seoDefaults.ts
│
├── public/
│   ├── fonts/
│   └── template-previews/             ← Static screenshots for template gallery
│
├── .env.local
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## Environment Variables

```env
# .env.local

# MongoDB
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/pagecraft

# NextAuth
NEXTAUTH_SECRET=your_secret_here
NEXTAUTH_URL=http://localhost:3000

# Razorpay
RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxx
RAZORPAY_KEY_SECRET=your_razorpay_secret

# App
NEXT_PUBLIC_APP_URL=https://pagecraft.in
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_live_xxxxxxxxxx
```

---

## API Routes Reference

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/[...nextauth]` | NextAuth login/session |
| GET | `/api/pages` | Get all pages for logged-in user |
| POST | `/api/pages` | Create new page |
| GET | `/api/pages/[pageId]` | Get specific page JSON |
| PUT | `/api/pages/[pageId]` | Update page JSON (auto-save) |
| DELETE | `/api/pages/[pageId]` | Delete page |
| POST | `/api/publish/[pageId]` | Publish page (generate public URL) |
| POST | `/api/payment/create-order` | Create Razorpay order |
| POST | `/api/payment/verify` | Webhook: verify + activate plan |
| POST | `/api/export/pdf` | Generate PDF via Puppeteer |
| GET | `/p/[slug]` | Public landing page (SSR) |

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/yourorg/pagecraft.git
cd pagecraft

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.example .env.local
# Fill in MONGODB_URI, NEXTAUTH_SECRET, RAZORPAY keys

# 4. Run development server
npm run dev

# Open http://localhost:3000
```

**Seed templates (optional):**
```bash
npm run seed:templates
```

---

## Roadmap

### MVP (v1.0)
- [x] Auth (register/login)
- [x] Multi-step onboarding
- [x] 10 static templates
- [x] Split-screen editor (drag & drop + inline edit)
- [x] Publish + public URL
- [x] WhatsApp share + QR code
- [x] Razorpay auto-payment
- [x] SEO (meta tags + JSON-LD)
- [x] PDF export

### v1.1
- [ ] Analytics dashboard (page views, WhatsApp clicks)
- [ ] Multiple pages per account
- [ ] Custom domain mapping (`mybusiness.com → pagecraft.in/p/slug`)
- [ ] Google Reviews auto-import for testimonials

### v1.2
- [ ] AI headline generator (fill in business type → generate hero text)
- [ ] Video background support in hero
- [ ] Multi-language support (Gujarati, Hindi)
- [ ] Form submissions stored + email notification

---

*Built with ❤️ using Next.js + MongoDB. Made for Indian businesses.*