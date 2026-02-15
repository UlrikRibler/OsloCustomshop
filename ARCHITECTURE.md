# Oslo Customshop - Website Architecture

## 1. Project Overview

**Type**: Premium E-commerce + Brand Showcase Website  
**Brand**: Oslo Customshop - Norwegian Crafted Santa Maria Grills  
**Target Audience**: BBQ enthusiasts, high-end outdoor kitchen buyers, restaurants  
**Tech Stack Recommendation**: Next.js 14 + TypeScript + Tailwind CSS + Sanity CMS + Shopify/Stripe

---

## 2. Site Structure & Navigation

```
┌─────────────────────────────────────────────────────────────┐
│  🏠 LOGO          GRILLS │ CUSTOM │ STORY │ GALLERY │ CONTACT│
└─────────────────────────────────────────────────────────────┘

Home (Landing)
├── Grills (Product Catalog)
│   ├── Santa Maria Series
│   ├── Accessories
│   └── Spare Parts
├── Custom (Bespoke Orders)
│   ├── Custom Request Form
│   ├── Design Consultation
│   └── Previous Custom Work
├── Story (About/Brand)
│   ├── Our Heritage
│   ├── Craftsmanship
│   └── The Team
├── Gallery (Portfolio)
│   ├── Customer Installations
│   ├── Before & After
│   └── Video Showcase
└── Contact
    ├── Contact Form
    ├── Showroom Location
    └── FAQ
```

---

## 3. Page-by-Page Breakdown

### 3.1 Home Page (`/`)
| Section | Components | Features |
|---------|------------|----------|
| **Header** | Logo, Nav, Cart Icon | Sticky, glassmorphism on scroll |
| **Hero** | Full-width bg image, H1, CTA buttons | Parallax, animated text reveal |
| **Features** | 3-column icon cards | Hover animations, scroll-triggered |
| **Featured Products** | Product carousel/grid | Quick view, add to cart |
| **Gallery Preview** | Masonry image grid | Lightbox on click |
| **Testimonials** | Customer quotes slider | Auto-rotate, star ratings |
| **Newsletter** | Email signup form | Validation, success toast |
| **Footer** | Links, social, contact info | Multi-column, back-to-top |

### 3.2 Grills Page (`/grills`)
- **Filters**: Category, Price Range, Material, Size
- **Sorting**: Price, Popularity, Newest
- **Product Card**: Image, Name, Price, Quick Add, Badge (New/Sale)
- **Pagination** or Infinite Scroll

### 3.3 Product Detail Page (`/grills/[slug]`)
- Image Gallery (zoom, thumbnail nav)
- Product Info (name, price, description)
- Variant Selector (size, material)
- Add to Cart CTA
- Technical Specifications (table)
- Related Products
- Reviews Section

### 3.4 Custom Page (`/custom`)
- Hero with bespoke messaging
- Process Steps (Consult → Design → Craft → Deliver)
- Custom Request Form (multi-step)
- Portfolio of previous custom work
- CTA for consultation booking

### 3.5 Story Page (`/story`)
- Heritage timeline
- Craftsmanship video/imagery
- Team section
- Norwegian authenticity badges

### 3.6 Gallery Page (`/gallery`)
- Filterable masonry grid
- Categories: Installations, Details, Videos
- Lightbox with sharing

### 3.7 Contact Page (`/contact`)
- Contact form (name, email, phone, message)
- Google Maps embed (showroom)
- Business hours
- FAQ accordion

---

## 4. Technical Architecture

### 4.1 Frontend
```
app/
├── layout.tsx              # Root layout with fonts, metadata
├── page.tsx                # Home page
├── globals.css             # Global styles + Tailwind
│
├── (routes)/
│   ├── grills/
│   │   ├── page.tsx        # Product listing
│   │   └── [slug]/
│   │       └── page.tsx    # Product detail
│   ├── custom/
│   │   └── page.tsx
│   ├── story/
│   │   └── page.tsx
│   ├── gallery/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
│
├── components/
│   ├── ui/                 # Reusable UI (Button, Card, Input)
│   ├── layout/             # Header, Footer, Navigation
│   ├── sections/           # Page sections (Hero, Features, etc.)
│   └── product/            # Product-specific components
│
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities, API clients
├── types/                  # TypeScript interfaces
└── public/                 # Static assets
```

### 4.2 Backend & CMS
| Service | Purpose |
|---------|---------|
| **Sanity CMS** | Content management (pages, blog, gallery) |
| **Shopify/Snipcart** | E-commerce (products, orders, payments) |
| **Vercel** | Hosting & Serverless Functions |
| **Resend/SendGrid** | Transactional emails |

### 4.3 Database Schema (Sanity)
```javascript
// Product
{
  _type: 'product',
  name: 'Santa Maria Elite',
  slug: { current: 'santa-maria-elite' },
  description: '...',
  price: 4999,
  images: [...],
  category: 'santa-maria-series',
  specifications: [...],
  inStock: true,
  featured: true
}

// Gallery Item
{
  _type: 'galleryItem',
  title: 'Customer Installation - Oslo',
  image: ...,
  category: 'installation',
  location: 'Oslo, Norway'
}

// Custom Request (Form submissions)
{
  _type: 'customRequest',
  customerName: '...',
  email: '...',
  requirements: '...',
  budget: '5000-10000',
  status: 'pending'
}
```

---

## 5. Design System

### 5.1 Color Palette
| Token | Value | Usage |
|-------|-------|-------|
| `--color-bg-primary` | `#0a0a0a` | Main background |
| `--color-bg-secondary` | `#141414` | Cards, sections |
| `--color-accent` | `#c9a962` | Gold/bronze highlights |
| `--color-text-primary` | `#ffffff` | Headlines |
| `--color-text-secondary` | `#a0a0a0` | Body text |
| `--color-fire` | `#e85d04` | Fire accents, CTAs |

### 5.2 Typography
| Element | Font | Weight | Size |
|---------|------|--------|------|
| H1 (Hero) | Playfair Display | 700 | 64px / 4rem |
| H2 | Playfair Display | 600 | 40px / 2.5rem |
| H3 | Inter | 600 | 24px / 1.5rem |
| Body | Inter | 400 | 16px / 1rem |
| Nav | Inter | 500 | 14px / 0.875rem |

### 5.3 Components Library
- **Buttons**: Primary (gold), Secondary (outline), Ghost
- **Cards**: Product card, Feature card, Testimonial card
- **Forms**: Input, Textarea, Select, Checkbox
- **Feedback**: Toast notifications, Loading states, Error boundaries

---

## 6. Key Features & Functionality

### 6.1 E-commerce
- [ ] Product catalog with filtering
- [ ] Shopping cart (sidebar or modal)
- [ ] Checkout flow (Shopify integration)
- [ ] Order tracking
- [ ] Wishlist/Favorites

### 6.2 User Experience
- [ ] Dark mode (default, matches brand)
- [ ] Smooth scroll animations (Framer Motion)
- [ ] Image lazy loading + blur placeholder
- [ ] Mobile-responsive navigation (hamburger)
- [ ] Search functionality

### 6.3 Performance
- [ ] Next.js Image optimization
- [ ] Static generation for products/pages
- [ ] Incremental Static Regeneration (ISR)
- [ ] Core Web Vitals optimization

### 6.4 SEO
- [ ] Meta tags, Open Graph, Twitter Cards
- [ ] Structured data (Product, LocalBusiness)
- [ ] XML sitemap
- [ ] robots.txt

---

## 7. Third-Party Integrations

| Service | Integration | Purpose |
|---------|-------------|---------|
| Sanity | `@sanity/client` | Headless CMS |
| Shopify | Storefront API | E-commerce backend |
| Stripe | `@stripe/stripe-js` | Payment processing |
| Google Maps | Maps Embed API | Showroom location |
| Resend | REST API | Email notifications |

---

## 8. Development Phases

### Phase 1: Foundation (Week 1)
- [ ] Project setup (Next.js, Tailwind, TypeScript)
- [ ] Design system implementation
- [ ] Layout components (Header, Footer)

### Phase 2: Core Pages (Week 2)
- [ ] Home page with all sections
- [ ] Static pages (Story, Contact)
- [ ] Sanity CMS setup

### Phase 3: E-commerce (Week 3)
- [ ] Product catalog
- [ ] Product detail pages
- [ ] Shopping cart

### Phase 4: Advanced Features (Week 4)
- [ ] Custom order form
- [ ] Gallery with filtering
- [ ] Animations & polish

### Phase 5: Launch Prep (Week 5)
- [ ] SEO optimization
- [ ] Performance audit
- [ ] Testing & bug fixes

---

## 9. File Structure Summary

```
oslo-customshop/
├── app/                    # Next.js App Router
├── components/             # React components
├── lib/                    # Utilities & API
├── public/                 # Static assets
├── sanity/                 # Sanity schema & config
├── styles/                 # Global styles
├── types/                  # TypeScript types
├── .env.local              # Environment variables
├── next.config.js
├── tailwind.config.ts
└── package.json
```

---

## 10. Next Steps

1. **Confirm tech stack** - Next.js + Sanity + Shopify recommended
2. **Gather assets** - High-res product photos, logo files
3. **Content preparation** - Product descriptions, specs, pricing
4. **Domain & hosting** - Set up Vercel + custom domain
5. **Start development** - Begin with Phase 1

---

*Architecture planned for Oslo Customshop - Premium Norwegian Grill Manufacturer*
