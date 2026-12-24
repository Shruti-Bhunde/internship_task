# Fluxurious Tech — Phase 1 Research & Architecture

> **Source Audit Date:** December 24, 2026  
> **Inspected URLs:**  
> - `https://www.fluxurioustech.com/services`  
> - `https://www.fluxurioustech.com/projects`  
> - Additional case study routes inspected for depth comparison: `/projects/webdev/1` (NetWealth India) and `/projects/webdev/6` (Gamers Tech Republic)  
> - Note: All content below is preserved verbatim from the live website. No services, projects, clients, technologies, or statistics have been invented.

---

## 1. Original Website Overview

- **Company Name:** Fluxurious Tech (wordmark rendered as `FLUXURIOUS TECH.` with a diamond-shaped `O` in `FLUXURIOUS`)
- **Logo Asset:** `/assets/FLUX_LOGO_upscaled-BPSdITiv.png`
- **Tagline (Footer):** *"Custom digital products and high-performance MVPs, designed with serious intent and delivered in structured 4-week sprints."*
- **Location:** Thane, Mumbai Metro, India (`IST (UTC+5:30)`)
- **Contact Channels:**
  - Email: `fluxurioustech@gmail.com`
  - Phone: `+91 8591903004`
  - WhatsApp Direct: `https://wa.me/918591903004`
  - Social Links: None listed in the footer.
- **Availability Banner (Footer):** `Accepting Q2/Q3 Projects • Rapid 4-Week Sprints`
- **Primary Navigation:** `About Us` (`/about`), `Services` (`/services`), `Projects` (`/projects`), `Pricing` (`/pricing`), plus `Contact Us` button (`/contact`). Collapses into a 300px right-side drawer on mobile (`<= 768px`).
- **Footer Structure:**
  - Top strip with availability pill, `WhatsApp Direct` chip, and email chip
  - 4 columns: Brand (`Direct Founder & Senior Engineer Access`), `Solutions` (6 links pointing to `/services`), `Company` (5 links), and `Studio Standards & Contact` (`100% IP Ownership`, `4-Week Production Handover`, address, phone)
  - Copyright bar (`© 2026 Fluxurious Tech. All rights reserved.`) + `Engineered in Mumbai, India • IST (UTC+5:30)` + `Back to top` button
- **Floating Global Widget:** `Ask FluxBot` button fixed at bottom-right with a pulsing green dot.
- **Core Shared Meta Fallback:** `"Fluxurious Tech — Launch-Ready Websites & Apps | MVPs Built in 1 Week"` (description highlights web development, mobile apps, and MVP studio in Mumbai with 4-week sprints; `theme-color: #0A0A1B`).

---

## 2. Existing Services Page Content Inventory

- **Page Title:** `Our Services — Web Development, Mobile Apps & UI/UX Design | Fluxurious Tech`
- **Meta Description:** `"Full-stack development services: UI/UX design, React frontend, Node.js backend, mobile apps, cloud deployment & AI chatbots. From design to deployment in 4 weeks."`

### 2.1 Hero Section
- **Headline (`<h1>`):** `Everything You Need to Launch`
- **Subheadline:** `From design to deployment, our services are built to bring your ideas to life with clarity and care.`
- **CTAs:**
  - `Start Your Project` -> `/contact`
  - `View Projects` -> `/projects`
- **Visual:** Inline Lottie SVG illustration of a purple rocket-riding character with floating UI accents + blurred purple glow (`/assets/Blur-CXTiqZ_r.png`).

### 2.2 Services Catalog Section
- **Eyebrow:** `Tailored Engineering & Design`
- **Headline (`<h2>`):** `Everything You Need to Build, Launch & Scale`
- **Subtitle:** `All deliverables, tech stacks, and features clearly defined upfront: no guesswork, no bloated timelines.`
- **4 Value Pillars:**
  1. `Rapid Delivery` — Turnaround in 3 to 7 days
  2. `Clean Architecture` — Modular, scalable code
  3. `100% IP Ownership` — Full code & design handover
  4. `Clear Communication` — Direct developer access
- **Category Filter Tabs (with item counts):**
  - `All` (8)
  - `Development` (4)
  - `Design` (1)
  - `Business` (1)
  - `AI` (1)
  - `Marketing` (1)

### 2.3 All 8 Services

| # | Service | Category | Badge | Turnaround | Description | Tech Stack | Package Output |
|---|---|---|---|---|---|---|---|
| 1 | UI/UX Design | Design | Design First | 3-5 Days | High-converting design systems & interactive prototypes. | Figma, Protopie, Design Tokens, Tailwind | Figma Source Files + Interactive Prototype + Style Guide |
| 2 | Frontend Development | Development | Popular | 5-7 Days | Blazing fast, animated, and pixel-perfect web experiences. | React, Next.js, TypeScript, Tailwind, Framer Motion | Clean Modular Source Code + Live Deployment + Docs |
| 3 | Backend & Database Systems | Development | Core Tech | 5-7 Days | Scalable APIs, resilient database architecture, and security. | Node.js, Python, PostgreSQL, Redis, Docker | Tested Backend API + OpenAPI/Swagger Docs + DB Schema |
| 4 | Mobile App Development | Development | High Impact | 7-14 Days | Cross-platform iOS and Android apps with native feel. | React Native, Flutter, Expo, Firebase, Native APIs | Production APK/IPA Builds + Source Repository + Setup Guide |
| 5 | Full Stack & Cloud Deployment | Development | Full Suite | 7-10 Days | End-to-end turnkey platforms built from scratch to launch. | React/Next.js, Node.js, PostgreSQL, AWS/Vercel, CI/CD | Turnkey Live Application + Full Admin Privileges & Docs |
| 6 | E-Commerce & Payment Engines | Business | Revenue Focused | 5-7 Days | High-converting online stores with bulletproof checkout. | Stripe, Razorpay, Next.js, Shopify/Custom, Tailwind | Ready-to-Sell Online Store + Gateway Integration + Training |
| 7 | AI Agents & Smart Chatbots | AI | Next-Gen | 3-5 Days | Intelligent automated customer engagement and workflows. | OpenAI / Gemini, LangChain, Vector DB, WhatsApp API | Embedded Chatbot / WhatsApp Bot + Admin Control Dashboard |
| 8 | SEO & Organic Growth | Marketing | Growth Engine | 3-5 Days | Rank higher on Google with technical SEO and structured data. | Schema.org, Google Search Console, Ahrefs, Next SEO | Audit Report + On-Page Implementation + Actionable Roadmap |

Each service card contains: icon box, badge, turnaround pill, title, tagline, tech chips, **5 Key Highlights**, **Package Output**, a single-open accordion (`View Sprint Workflow (5 steps)`), and a `Start This Project` CTA button. Full per-service highlights and 5-step workflows are stored verbatim in [`src/data/servicesData.js`](file:///c:/Projects/internship_task/src/data/servicesData.js).

### 2.4 5-Step Delivery Process Section
- **Eyebrow:** `HOW WE EXECUTE`
- **Headline (`<h2>`):** `Our 5-Step Rapid Delivery Method`
- **Subtitle:** `From initial brief to production launch with absolute precision, daily clarity, and zero stress.`
- **Steps:**
  1. `01` **Discovery & Scope** — We align on your product vision, define must-have features, and create a locked 7-day or sprint delivery roadmap.
  2. `02` **Architecture & UI Design** — Crafting responsive layouts, interactive components, and database schemas with crystal-clear visual hierarchy.
  3. `03` **Agile Development** — Writing high-performance, modular code backed by automated testing and continuous preview staging links.
  4. `04` **QA & Optimization** — Rigorous cross-device testing, lighthouse speed tuning, SSL security, and payment/database stress testing.
  5. `05` **Launch & Handover** — Deploying to production, configuring custom domains, and handing over 100% IP code ownership with complete docs.

### 2.5 FAQ Section
- **Pill:** `Clear Answers & Transparency`
- **Headline (`<h2>`):** `Frequently Asked Questions`
- **Subtitle:** `Everything you need to know about our 4-week delivery sprints, engineering standards, deliverables, and guarantees.`
- **Filter Tabs:** `All`, `Process & Speed`, `Tech & Ownership`, `Pricing & Support`
- **8 Accordion Items** (verbatim text in [`src/data/servicesData.js`](file:///c:/Projects/internship_task/src/data/servicesData.js)):
  1. *Process & Speed* — How fast can you build and launch my project?
  2. *Process & Speed* — What is your communication and sprint management workflow?
  3. *Tech & Ownership* — What technologies and frameworks does Fluxurious Tech use?
  4. *Tech & Ownership* — Do I retain 100% ownership of the source code and assets?
  5. *Tech & Ownership* — Can you integrate with our existing software, APIs, and databases?
  6. *Pricing & Support* — How does your pricing work, and are there hidden costs? (Mentions `Starter Sprint $2,499`, `Pro Full-Stack $4,999`)
  7. *Pricing & Support* — What happens after launch? Do you provide warranty and support? (Mentions `30-day post-launch warranty`)
  8. *Process & Speed* — How do we get started with Fluxurious Tech?

### 2.6 Bottom CTA Banner
- **Eyebrow:** `STILL HAVE QUESTIONS?`
- **Headline (`<h3>`):** `Speak directly with our technical team`
- **Body:** `Get immediate clarity on your project scope, architecture, or custom requirements without any sales pressure.`
- **CTAs:** `Chat on WhatsApp` (`wa.me/918591903004`), `Book Discovery Call` (`/contact`)
- **Missing on Original Page:** No client testimonials or verified case-study outcome metrics are shown.

---

## 3. Existing Projects Page Content Inventory

- **Page Title:** `Our Projects — Web & Mobile App Portfolio | Fluxurious Tech`
- **Meta Description:** `"Explore our portfolio of custom websites, mobile apps, and backend systems. Real case studies showcasing modern design and engineering excellence."`

### 3.1 Hero Section
- **Headline (`<h1>`):** `Bringing Ideas to Life`
- **Subheadline:** `Explore the digital products we've designed, developed, and delivered with purpose and precision.`
- **CTAs:**
  - `Start Your Project` -> `/contact`
  - `Our Services` -> `/services`
- **Visual:** Inline Lottie SVG of a developer at a laptop with lightbulb, chat bubble, and envelope icons + purple glow background.

### 3.2 Presentation & Filtering
- **Filter Tabs (4):** `Web Development` (active by default, 6 items), `Web Design` (2 items), `App Development` (2 items), `Backend Systems` (3 items). No item counts, search bar, or sorting controls.
- **Layout:** Alternating vertical showcase rows (text + `View Project` pill button on one side, framed preview screenshot on the other).
- **Card Data Shown:** Only title, subtitle, short description, screenshot (`alt="Project Screenshot"`), and `View Project` button. No tech tags, client names, or outcomes on listing cards.

### 3.3 Complete Project List (13 Projects)

| Category | Project Name | Subtitle | Original Description | Image Asset | Detail URL | Notes / Anomalies |
|---|---|---|---|---|---|---|
| Web Development | NetWealth India | Premium Website for a Modern Fintech Brand | Built a sleek, responsive platform for a finance company offering credit, loans, insurance, and investment tools | `NetwealthIndia-BM3XHhxF.png` | `/projects/webdev/1` | Legacy detail template; no tech stack or metrics |
| Web Development | Gamers Tech Republic | Premium Esports Gaming Cafe Website | Designed a high-energy esports cafe website featuring dual-zone booking, custom PC build configurator, competitive leaderboards, and a bold neon-red gaming aesthetic — built for Thane's premier gaming arena. | `GamersTechRepublic-JTtw9d8P.png` | `/projects/webdev/6` | Richer case study with 7 tech pills & 6 feature cards |
| Web Development | EmergentOS | Advisory Operations Platform for Financial Brokers | Built a comprehensive SaaS platform for financial advisors featuring client onboarding automation, CRM, premium tracking, and compliance-ready workflows — all in one fast, secure workspace. | `EmergentOS-9OOXfyY9.png` | `/projects/webdev/5` | Detail page not inspected |
| Web Development | Gym Website | Modern, powerful, and built to move | Sleek design. Fast access. Made for members who lift, train, and hustle, and for the trainers who keep them going. | `GymWebsite-z9CZljxf.png` | `/projects/webdev/2` | Generic title; detail page not inspected |
| Web Development | Bayside Sports Redesign | Scalable Online Store | Revamped the site for speed, clarity, and energy so fans and players connect with the action in seconds. | `BaysideSports-TZUlC7B-.png` | `/projects/webdev/4` | Detail page not inspected |
| Web Development | BlingxBeyond | Timeless Fashion & Jewelry | Designed a stunning e-commerce platform for premium jewelry and fashion accessories, where elegant design meets seamless shopping experience. | `LuxuryVacations-DC6BcqNs.png` | `/projects/webdev/3` | Image filename mismatch (`LuxuryVacations`), though image shows jewelry |
| Web Design | Aarohan | Education for every dream | Designed a platform to uplift underserved students: accessible, inspiring, and built to break barriers. | `Aarohan-D0kupdXH.png` | `/projects/webdesign/1` | Detail page not inspected |
| Web Design | Student Dashboard | One hub. Everything students need | Designed a platform to uplift underserved students: accessible, inspiring, and built to break barriers. | `Student_Dashboard-FM9t4uvG.png` | `/projects/webdesign/2` | **Duplicate description** of Aarohan verbatim |
| App Development | Stylish | Fashion & Shopping | A modern clothing shopping app with seamless user experience. | `Mob1-13rI6ba9.jpg` | `/projects/appdev/1` | Detail page not inspected |
| App Development | Music App | Entertainment | Stream and discover music with a beautiful interface. | `Mob3-DKT4oDMN.png` | `/projects/appdev/2` | Generic title; detail page not inspected |
| Backend Systems | DreamStack | AI-Powered Website Builder | Built a revolutionary platform that creates stunning websites with AI in minutes. Features bulk import functionality and automated project management. | `DreamStack-BKgpZylA.jpg` | `/projects/backendsystems/1` | Detail page not inspected |
| Backend Systems | Database Management | High-Performance Data Solutions | Designed and implemented database systems with optimization, backup strategies, and real-time synchronization. | `projects-NlxsF1QJ.png` | *None* | **Broken:** placeholder food/Lorem ipsum image; button runs `alert("View Project clicked!")` |
| Backend Systems | Cloud Infrastructure | AWS/Azure Deployment | Set up scalable cloud infrastructure with load balancing, auto-scaling, and monitoring systems. | `projects-NlxsF1QJ.png` | *None* | **Broken:** same placeholder food/Lorem ipsum image; no detail route |

### 3.4 Inspected Detail Pages (Depth Comparison)
1. **NetWealth India (`/projects/webdev/1`)** — Older/basic template: falls back to generic home `<title>`, omits `<main>` landmark, shows `Visit Website` (`https://netwealth-new.vercel.app/`), Vimeo walkthrough iframe, boilerplate copy, and `Mockup_NetWealth-Dfb90F7q.png`. No tech stack or feature breakdown.
2. **Gamers Tech Republic (`/projects/webdev/6`)** — Modern bespoke template: custom `<title>`, `Visit Website` (`https://gamers-tech-republic-ubv1.vercel.app/`), Vimeo walkthrough iframe, **7 tech stack pills** (`Next.js 14`, `React`, `Tailwind CSS`, `Framer Motion`, `Lucide Icons`, `Vimeo Stream API`, `Vercel`), **6 feature cards** (`Dual-Zone Booking Engine`, `Interactive PC Configurator`, `Tournament & Leaderboard System`, `Sim-Racing Telemetry Suite`, `Cyberpunk Neon-Red Aesthetic`, `Cafe Experience & VIP Lounges`), and a full-platform showcase image.

### 3.5 Bottom Section
- No bottom CTA banner exists before the footer on `/projects` (unlike `/services`).

---

## 4. Existing Design Observations

### 4.1 Color Palette (from `/assets/index-D4ajiBNM.css`)
- **Background:** `#0a0a1b` (dark navy-black); footer gradient `#0a0a1b` -> `#070714`
- **Navbar:** `#0a0a1bd9` with `backdrop-filter: blur(12px)`, bottom border `rgba(171, 40, 250, 0.12)`
- **Primary Accents:** `#ab28fa` (vivid purple), `#7c159f` / `#9333ea` (deep purple), `#c084fc` / `#d896ff` (lavender)
- **Glass Cards:** `#12102699`, border `rgba(85, 81, 119, 0.45)`, hover border `#ab28faa6`, `backdrop-filter: blur(14px)`
- **Status Green:** `#22c55e` dot, `#86efac` text, `#22c55e14` tint
- **Text:** `#ffffff` (headings), `#ffffffe6` (subtitles), `#ffffffb3` / `#ffffffa6` (muted body ~65–70% opacity), `#e0e0e0` (chips)

### 4.2 Typography
- **Headings (`--font-heading`):** `Syne` (weights 500–800, `letter-spacing: -0.02em`)
- **Body (`--font-body`):** `Plus Jakarta Sans` (weights 300–800)
- **Observed Scales:** Hero H1 `3rem` (home) / `2.8rem` (projects desktop; jumps to `3.5rem` at `<=1024px`, `2.5rem` at `<=768px`, `2rem` at `<=480px`); FAQ H2 `2.75rem`; Service Card H3 `1.32rem`; Nav link `13.5px`.

### 4.3 Visual Style & Patterns
- Dark glassmorphic aesthetic with heavy radial purple glows, concentric arc backgrounds, inline Lottie SVG hero scenes, and custom base64 PNG cursor override.

---

## 5. Identified Usability Problems

1. **Aggressive Scroll-Reveal / Unmounting:** Cards and sections remain invisible/at near-zero opacity or unmount from the DOM when outside the viewport. This causes blank gaps on fast scroll, hides content from `Ctrl+F` search, disrupts keyboard tabbing, and hurts accessibility.
2. **Broken & Placeholder Portfolio Entries:**
   - `Database Management` triggers a leftover debug `window.alert("View Project clicked!")`.
   - Both `Database Management` and `Cloud Infrastructure` display an unrelated food/recipe `"Lorem ipsum"` mockup.
   - `Student Dashboard` copies `Aarohan`'s description verbatim.
   - `BlingxBeyond` uses an asset named `LuxuryVacations`.
   - Four entries use generic titles (`Gym Website`, `Music App`, `Database Management`, `Cloud Infrastructure`).
3. **Inconsistent Case Study Depth:** Newer case studies include tech stacks, custom titles, and feature grids; older ones use boilerplate copy and fallback titles. Zero client/business metrics are presented on the listing cards or inspected detail pages.
4. **Conflicting Delivery Timelines:** Metadata says `"MVPs Built in 1 Week"`, pillars say `"3 to 7 days"`, service cards vary from `3-5 Days` to `7-14 Days`, process step 1 mentions a `"7-day or sprint"` roadmap, and FAQ/footer highlight `"4-Week Delivery Sprints"`.
5. **Weak Button Hierarchy & Missing CTAs:** Both hero buttons on `/services` and `/projects` share identical glowing purple styling, blurring primary vs. secondary actions. `/projects` also lacks item counts on filter tabs and lacks a bottom conversion CTA banner.
6. **UI Overlap & Minor Accessibility / CSS Bugs:**
   - Floating `Ask FluxBot` button directly overlaps and occludes the footer's `Back to top` button on desktop.
   - Tablet breakpoint bug: `@media (max-width: 1024px)` enlarges `.hero-title` from `2.8rem` to `3.5rem`.
   - Custom PNG cursor replaces native cursor feedback globally.
   - Some navigation CTAs are bare `<button>` elements instead of `<a>` links (preventing middle-click / previewing URLs).
   - `/projects/webdev/1` omits a semantic `<main>` landmark.
   - Generic `alt="Project Screenshot"` on all project cards hurts screen readers and SEO.

---

## 6. Potential Creative Improvements

### Services Page (`/services`)
- **Clearer Editorial Hierarchy:** Replace uniform dark glowing boxes and identical twin hero buttons with crisp primary/secondary CTA contrast and an intentional asymmetric editorial grid or scannable bento layout.
- **Persistent Visibility & Purposeful Motion:** Keep all cards rendered in the DOM (fixing `Ctrl+F` and accessibility); use subtle Framer Motion layout transitions (`AnimatePresence` / `layoutId` active tab underline) instead of unmounting on scroll.
- **Interactive Service Comparison & Expandable Workflows:** Let visitors quickly compare turnaround, deliverables, and tech stacks across all 8 services; present each service's 5-step workflow cleanly in an expandable drawer or panel without visual clutter.
- **Timeline Clarity:** Visually distinguish *Focused Deliverable Turnaround* (3–14 days) from *Full-Product 4-Week Sprints* so users are not confused by conflicting labels.
- **Refined Visual Process Stepper:** Turn the 5-step delivery method into an interactive horizontal/vertical timeline with clear deliverables at each step.
- **Upgraded FAQ Experience:** Add smooth category pill filtering (with counts), animated accordion height transitions, and accessible `aria-expanded` / keyboard support.
- **Better Visual Balance:** Reduce heavy purple glow overload in favor of cleaner typographic contrast, structured spacing, subtle surface elevation, and purposeful accent usage.

### Projects Page (`/projects`)
- **All-Projects Default + Category Counts:** Add an `All (13)` filter option alongside the 4 category tabs with live counts, so first-time visitors immediately grasp the full breadth of work.
- **Rich Portfolio Grid + Quick-View Case Study Drawer:** Replace repetitive alternating text/image rows with a crisp responsive showcase grid (or toggleable featured + grid view) featuring descriptive `alt` text, category badges, and an accessible slide-over/modal preview where users can read the full overview, verified tech stack (only where actually documented), and external links.
- **Honest Handling of Incomplete Entries:** Present `Database Management` and `Cloud Infrastructure` as clean architecture/capability entries (using crisp Lucide icons/abstract diagrams instead of the broken Lorem ipsum food mockup) with no broken `alert()` buttons. Flag duplicate descriptions for user review rather than inventing fake copy.
- **Bottom Conversion CTA:** Add a strong, clear project inquiry section above the footer matching the brand's actual WhatsApp and discovery-call flow.
- **Consistent Branding & Non-Occluded Footer:** Keep the `Back to top` button unobstructed and accessible, improve contrast ratios, preserve native cursors, and use semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<footer>`).

---

## 7. Proposed Technical Architecture

### Tech Stack (No Backend Required)
- **Framework:** React 19 (JavaScript / JSX)
- **Build Tool:** Vite 8
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing:** React Router v7 (`react-router-dom`)
- **Icons:** Lucide React (`lucide-react`)
- **Animation:** Framer Motion (`framer-motion`)
- **Package Manager:** `npm`
- **Deployment Target (Non-Vercel):** Static SPA hosting such as **Netlify**, **Cloudflare Pages**, or **GitHub Pages** (with SPA fallback rewrite to `index.html`). *Note: Vercel is excluded as requested.*

### Folder Structure
```text
internship_task/
├── index.html
├── package.json
├── vite.config.js
├── PROJECT_RESEARCH.md
└── src/
    ├── main.jsx                  # App entry point + BrowserRouter
    ├── index.css                 # Tailwind CSS v4 import & base styles
    ├── App.jsx                   # Route definitions (/services, /projects)
    ├── assets/                   # Local images, logos, static media (Phase 2)
    ├── components/               # Reusable shared UI components
    │   ├── Container.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   └── ScrollToTop.jsx
    ├── data/                     # Verbatim structured company content
    │   ├── projectsData.js
    │   ├── servicesData.js
    │   └── siteInfo.js
    ├── hooks/                    # Custom React hooks
    │   └── useDocumentTitle.js
    ├── layouts/                  # Page shell layouts
    │   └── MainLayout.jsx
    ├── pages/                    # Route-level pages (Phase 1 placeholders)
    │   ├── ProjectsPage.jsx
    │   └── ServicesPage.jsx
    └── utils/                    # Small pure utility functions
        └── cn.js
```

### Key Architectural Decisions
1. **Data-Driven Rendering:** All company text, categories, workflows, FAQs, and projects live in `src/data/*.js` so UI components stay modular, clean, and easy to update when missing project details are supplied.
2. **Zero Backend:** Pure client-side SPA with static data and direct external contact links (`mailto:`, `tel:`, WhatsApp).
3. **Minimal Dependencies:** Only the explicitly requested packages are installed (`react`, `react-dom`, `react-router-dom`, `lucide-react`, `framer-motion`, `vite`, `@vitejs/plugin-react`, `tailwindcss`, `@tailwindcss/vite`).
4. **Accessible Defaults:** Semantic landmarks, native cursors, persistent DOM rendering, `ScrollToTop` on route navigation, and per-route document titles via `useDocumentTitle`.
5. **Phase 2 Readiness:** Shared `MainLayout` (`Navbar`, `<main>`, `Footer`) and verified data modules are ready so Phase 2 can focus purely on crafting the creative redesigns of `/services` and `/projects` with reusable feature components (`ServiceCard`, `ServiceFilterBar`, `ProcessTimeline`, `FaqAccordion`, `ProjectCard`, `ProjectModal`, etc.).
