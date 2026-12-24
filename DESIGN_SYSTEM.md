# Fluxurious Tech — Design System & Creative Direction (Phase 2)

> **Status:** Draft for manual review before Phase 3 page implementation  
> **Content Source:** [PROJECT_RESEARCH.md](file:///c:/Projects/internship_task/PROJECT_RESEARCH.md) (no company facts, services, projects, clients, or metrics have been invented or altered)  
> **Core Concept:** **Obsidian & Bone — Architectural Precision**

---

## 1. Overall Creative Direction

The redesign repositions Fluxurious Tech from a dark, glow-heavy glassmorphism site into a **calm, editorial digital product studio**. Rather than mimicking generic SaaS landing pages or reusing the original site's heavy neon purple blurs, the visual language draws from Swiss-modernist grids, contemporary industrial design monographs, and precision engineering specs.

### Guiding Principles
1. **Alternating Tonal Rhythm:** Alternate deliberate **deep obsidian charcoal** sections (`#0E0E11`) with **warm bone off-white** editorial sections (`#F5F3EE`) to create natural visual chapters, reduce dark-mode eye fatigue, and give strong contrast to photography and typography.
2. **Restraint Over Decoration:** Replace heavy radial glows and blurred drop shadows with crisp `1px` hairline dividers, deliberate surface steps, and generous negative space.
3. **Violet as Punctuation, Not Wallpaper:** Keep purple/iris (`#7C5CFF` / `#5B3CE0`) strictly for active filter indicators, focus rings, section indices, subtle badges, and high-priority interactive affordances.
4. **Honest Hierarchy & Clarity:** Fix every Phase 1 usability issue—distinct primary vs. secondary CTAs, persistent DOM rendering (no scroll-unmounting voids), clear timeline labeling (*3–14 day focused deliverables* vs. *4-week full-product sprints*), descriptive `alt` text, native cursors, and clean placeholder handling for incomplete backend entries.
5. **Typography-Led Expression:** Let confident display proportions, disciplined grid alignment, and tabular monospace metadata carry the visual personality rather than Lottie cartoons or decorative clutter.

---

## 2. Colour Palette

All pairings target **WCAG AA (≥ 4.5:1)** for body text and **≥ 3:1** for large display type and UI borders.

### 2.1 Dark Studio Surfaces
| Token | CSS Variable | HEX | Role |
|---|---|---|---|
| Obsidian Canvas | `--color-obsidian` | `#0E0E11` | Primary dark section background (heroes, process, closing CTA, footer) |
| Charcoal Elevated | `--color-charcoal` | `#16161B` | Elevated cards, drawers, navigation scroll surface, featured frames |
| Graphite Inset | `--color-graphite` | `#1F1F26` | Hover state on dark surfaces, secondary button fill on dark, code/spec strips |
| Dark Hairline | `--color-line-dark` | `#2A2A33` | `1px` dividers and crisp structural borders on dark |

### 2.2 Light Editorial Surfaces
| Token | CSS Variable | HEX | Role |
|---|---|---|---|
| Bone Canvas | `--color-bone` | `#F5F3EE` | Primary warm off-white section background (catalog, portfolio grid, FAQ) |
| Chalk Card | `--color-chalk` | `#FCFBF9` | Elevated light cards, modal content panes, accordion surfaces |
| Stone Muted | `--color-stone` | `#E9E6DE` | Muted chips, inactive filter tracks, technical metadata bars |
| Light Hairline | `--color-line-light` | `#D8D4C9` | `1px` dividers, ledger lines, and subtle card borders on light |

### 2.3 Brand Accent — Restrained Iris / Violet
| Token | CSS Variable | HEX | Role |
|---|---|---|---|
| Iris Primary | `--color-iris` | `#7C5CFF` | Active tab indicators, primary buttons on dark, focus rings |
| Iris Deep | `--color-iris-deep` | `#5B3CE0` | Accessible violet text/links on `#F5F3EE`, primary button hover |
| Iris Hover (Dark) | `--color-iris-hover` | `#9178FF` | Hover state for primary violet actions on dark |
| Iris Mist (Light Tint) | `--color-iris-mist` | `#EEEAFF` | Subtle active pill background / eyebrow accent wash on light |
| Iris Shade (Dark Tint) | `--color-iris-shade` | `#241D3D` | Subtle badge/icon container tint on dark |
| Iris Soft Text (Dark) | `--color-iris-soft` | `#C2B5FF` | High-contrast violet text/eyebrow on `#0E0E11` (~9.5:1) |

### 2.4 Text & Foreground Tokens
| Token | CSS Variable | HEX | Contrast Note |
|---|---|---|---|
| Ink Dark (on Bone) | `--color-ink` | `#141418` | Primary headings & titles on `#F5F3EE` (~16.5:1) |
| Muted on Light | `--color-muted-light` | `#52505A` | Body copy & descriptions on `#F5F3EE` (~7.1:1) |
| Subtle on Light | `--color-subtle-light` | `#66636F` | Eyebrows, captions, meta labels on `#F5F3EE` (~5.1:1) |
| Ink Light (on Obsidian) | `--color-paper` | `#F4F2ED` | Primary headings & titles on `#0E0E11` (~17.1:1) |
| Muted on Dark | `--color-muted-dark` | `#ABA8B4` | Body copy & descriptions on `#0E0E11` (~7.9:1) |
| Subtle on Dark | `--color-subtle-dark` | `#858290` | Meta labels & timestamps on `#0E0E11` (~4.9:1) |

### 2.5 Semantic & Status Colours
| Token | CSS Variable | HEX | Usage |
|---|---|---|---|
| Live Emerald Dot | `--color-status-live` | `#22C55E` | Small availability indicator dot (`Accepting Q2/Q3 Projects`) |
| Live Text (Dark) | `--color-status-live-dark` | `#86EFAC` | Availability label on dark backgrounds |
| Live Text (Light) | `--color-status-live-light` | `#166534` | Availability label on light backgrounds |
| Notice Amber | `--color-status-notice` | `#B45309` | Internal/subtle note indicator where original data is incomplete |

### 2.6 Controlled Gradients (Strictly Limited)
- **Hero Ambient Field (Dark only):**  
  `radial-gradient(58% 48% at 82% 14%, rgba(124, 92, 255, 0.14) 0%, rgba(14, 14, 17, 0) 70%)`
- **Closing CTA Surface:**  
  `linear-gradient(135deg, #16161B 0%, #1C182B 100%)`
- **Accent Hairline Divider (Section transitions):**  
  `linear-gradient(90deg, #7C5CFF 0%, rgba(124, 92, 255, 0.12) 45%, rgba(124, 92, 255, 0) 100%)`

> No multi-stop neon buttons, no rainbow borders, no pulsing box glows on cards.

---

## 3. Typography

### 3.1 Font Pairing
| Role | Font Family | Weights | Why |
|---|---|---|---|
| **Display & Headings** | `Space Grotesk` | `500`, `600`, `700` | Architectural geometric sans with confident studio presence, tighter optical tracking, and crisp legibility at both hero and card sizes (more disciplined than the original `Syne`). |
| **Body & UI** | `DM Sans` | `400`, `500`, `600`, `700` | Neutral, highly readable neo-grotesk that pairs cleanly with `Space Grotesk` for paragraphs, descriptions, navigation, and buttons. |
| **Technical / Index Meta** | `JetBrains Mono` | `400`, `500` | Used sparingly with `tabular-nums` for step indices (`01`–`05`), turnaround times (`3-5 Days`), category counts (`08`, `13`), and tech chips. |

Google Fonts are loaded in [index.html](file:///c:/Projects/internship_task/index.html) with `display=swap` and clean system fallbacks defined in [src/index.css](file:///c:/Projects/internship_task/src/index.css).

### 3.2 Fluid Typography Scale
Replaces the original site's broken desktop/tablet heading inversion with monotonic `clamp()` scaling:

| Role | Size (`clamp()`) | Line Height | Tracking | Weight | Font |
|---|---|---|---|---|---|
| Hero Display (`h1`) | `clamp(2.5rem, 5.2vw, 4.25rem)` | `1.04` | `-0.03em` | `700` | Space Grotesk |
| Section Heading (`h2`) | `clamp(1.875rem, 3.2vw, 2.75rem)` | `1.12` | `-0.025em` | `600` | Space Grotesk |
| Feature / Card Title (`h3`) | `clamp(1.25rem, 1.6vw, 1.5rem)` | `1.25` | `-0.015em` | `600` | Space Grotesk |
| Lead Subtitle | `clamp(1.0625rem, 1.3vw, 1.2rem)` | `1.55` | `-0.005em` | `400` | DM Sans |
| Body Default | `0.96875rem` (`15.5px`) | `1.65` | `0` | `400` | DM Sans |
| UI Control / Nav | `0.875rem` (`14px`) | `1.2` | `0` | `500` | DM Sans |
| Eyebrow / Overline | `0.75rem` (`12px`) | `1.2` | `0.12em` | `500` | JetBrains Mono (uppercase) |
| Meta / Tech Chip | `0.75rem` (`12px`) | `1.3` | `0.01em` | `400` | JetBrains Mono |

- **Reading width cap:** Long-form copy constrained to `60ch–68ch` (`max-w-2xl`) for effortless scanning.
- **Numeric alignment:** Always enable `font-variant-numeric: tabular-nums` on counts, timelines, and step indicators.

---

## 4. Spacing System & Grid

Built on a **4px base unit / 8px spatial rhythm**:

| Token | Value | Typical Use |
|---|---|---|
| `--space-1` | `0.25rem` (4px) | Tight icon gaps, badge padding |
| `--space-2` | `0.5rem` (8px) | Inline chip gaps, button icon gap |
| `--space-3` | `0.75rem` (12px) | Stack rhythm inside compact elements |
| `--space-4` | `1rem` (16px) | Mobile container padding, control padding |
| `--space-6` | `1.5rem` (24px) | Card internal spacing, grid gutters (mobile/tablet) |
| `--space-8` | `2rem` (32px) | Desktop card padding, grid gutters |
| `--space-12` | `3rem` (48px) | Sub-section breaks, header-to-grid gap |
| `--space-section` | `clamp(4.5rem, 8vw, 7.5rem)` | Vertical section padding |

- **Container Max Width:** `1240px` (`--container-max`), horizontal padding `clamp(1.25rem, 4vw, 2.5rem)`.
- **Grid System:** 12-column CSS Grid on desktop (`gap: 1.5rem` to `2rem`), 6-column on tablet, single-column flow on mobile.

---

## 5. Border Radius & Shadow Conventions

Architectural, crisp geometry—avoiding overly puffy pill-everything cards:

| Token | Value | Usage |
|---|---|---|
| `--radius-xs` | `4px` | Tech stack tokens, status pills, index tags |
| `--radius-sm` | `6px` | Primary/secondary buttons, inline links |
| `--radius-md` | `10px` | Compact panels, accordion items, input fields |
| `--radius-lg` | `14px` | Service cards, project showcase frames, CTA bands |
| `--radius-xl` | `18px` | Case-study slide-over / modal framing |
| `--radius-full` | `9999px` | Live status dot, circular icon controls (`Close`, `Back to top`) |

### Elevation & Shadow Philosophy
- **Default state:** Flat — use `1px solid` hairlines (`--color-line-dark` / `--color-line-light`) and tonal surface contrast instead of drop shadows.
- **Hover state:** Border sharpens (`#B5AE9E` on light, `#454556` on dark, or subtle `#7C5CFF` tint on interactive cards) + `translateY(-2px)` lift.
- **Overlay / Floating layers only:**
  - `--shadow-soft`: `0 8px 24px -12px rgba(14, 14, 17, 0.16)` (scrolled sticky light surfaces, small popovers)
  - `--shadow-overlay`: `0 24px 64px -20px rgba(0, 0, 0, 0.55)` (mobile drawer, case-study slide-over modal)

---

## 6. Button Styles

Strict primary vs. secondary hierarchy fixes the original site's identical twin hero buttons. All buttons use native `<a href>` / `<Link>` when navigating so middle-click and URL preview work properly, reserving `<button>` for in-page actions.

| Variant | Dark Surface (`#0E0E11`) | Light Surface (`#F5F3EE`) | Usage |
|---|---|---|---|
| **Primary** | Fill `#7C5CFF`, text `#FFFFFF`, hover `#9178FF` | Fill `#141418`, text `#F5F3EE`, hover `#2A2A33` | One dominant action per viewport (`Start Your Project`, `Book Discovery Call`, `Inspect Case Study`) |
| **Secondary** | Fill transparent, `1px solid #3A3A47`, text `#F4F2ED`, hover fill `#1F1F26` | Fill transparent, `1px solid #C8C3B6`, text `#141418`, hover fill `#E9E6DE` | Supporting action (`View Projects`, `Our Services`, `Chat on WhatsApp`) |
| **Ghost / Editorial Link** | Text `#C2B5FF` with trailing `ArrowRight` icon, underline on hover | Text `#5B3CE0` with trailing `ArrowRight` icon, underline on hover | Card-level inline triggers (`View Sprint Workflow`, `Visit Live Site`) |

- **Sizing:** `sm` (`36px` height, `px-3.5`), `md` (`44px` height, `px-5` — default), `lg` (`50px` height, `px-6` — hero/closing CTA).
- **Focus Ring:** `2px solid #7C5CFF` with `2px` offset (`focus-visible` only).
- **Hover Micro-interaction:** Subtle arrow translation (`translateX(3px)`) on icon links; crisp color transition (`160ms ease-out`).

---

## 7. Card Styles

Cards use distinct architectural treatments based on their role instead of repeating one identical glowing glass box everywhere:

### 7.1 Service Cards (on Bone `#F5F3EE`)
- **Surface:** Chalk `#FCFBF9`, `1px solid #D8D4C9`, `border-radius: 14px`, padding `2rem`.
- **Internal Structure (top to bottom):**
  1. **Meta Row:** Small Iris-tinted Lucide icon square (`36px`) + category index & turnaround monospace pill (`3-5 Days`) + restrained badge (`Popular`, `Design First`, etc.).
  2. **Title & Lead:** `Space Grotesk` `h3` + concise 1-line description.
  3. **Tech Strip:** Single row of subtle Stone `#E9E6DE` monospace tokens (`Figma`, `Tailwind`, etc.).
  4. **Key Highlights:** Clean 5-item hairline-spaced checklist (`Check` icon in `#5B3CE0`).
  5. **Package Output Bar:** Inset `#F5F3EE` strip with crisp `DELIVERABLE` micro-label.
  6. **Interactive Footer:** Toggleable `Sprint Workflow (5 steps)` accordion trigger + `Start This Project` editorial link.
- **Hierarchy Differentiation:** Flagship services (`Frontend Development`, `Full Stack & Cloud Deployment`) can span wider or carry a subtle top `2px` Iris accent bar to break visual monotony on the 2-column grid.

### 7.2 Project Card Archetypes (Varied — Not Identical!)
| Archetype | Used For | Layout & Aspect Ratio |
|---|---|---|
| **A. Spotlight Feature Card** (Dark or Light split, 12 cols) | *Gamers Tech Republic* (richest verified case study) | 7-col crisp `16:10` framed screenshot + 5-col editorial narrative, category label, verified 7-item tech strip, and `Inspect Case Study` CTA |
| **B. Wide Landscape Card** (7 or 8 cols) | *NetWealth India*, *EmergentOS* | Expansive `16:10` preview image above compact title, subtitle, 1–2 line summary, and category indicator |
| **C. Compact Editorial Card** (4 or 5 or 6 cols) | *Bayside Sports Redesign*, *BlingxBeyond*, *Gym Website*, *Aarohan*, *Student Dashboard*, *DreamStack* | Tighter `4:3` preview frame with crisp hover zoom (`scale(1.025)`), title, subtitle, and subtle arrow action |
| **D. Portrait Mobile Frame Card** (4 or 6 cols) | *Stylish*, *Music App* | Centered vertical device-proportioned preview (`aspect-[9/16]` inside a clean Stone backdrop) so mobile screenshots are showcased properly instead of cropped horizontally |
| **E. Architecture Blueprint Card** (6 cols, non-image) | *Database Management*, *Cloud Infrastructure* | Honest technical schematic/icon card on subtle dotted/lined `#16161B` surface—**no broken Lorem ipsum food mockup and no debug `alert()` button** |

---

## 8. Animation Principles (Framer Motion)

Motion reinforces precision and spatial clarity—never slows navigation or hides content.

- **Signature Easing:** `[0.22, 1, 0.36, 1]` (architectural ease-out deceleration; zero bouncy springs on text/cards).
- **Duration Scale:**
  - Micro-feedback (hover, focus, button arrow): `150ms–180ms`
  - UI state change (tab switch, accordion, dropdown): `240ms–320ms`
  - Drawer / Case-study modal enter & exit: `320ms–380ms`
- **Core Interactions:**
  - **Shared-Element Filter Underline:** `layoutId="services-tab-indicator"` / `layoutId="projects-tab-indicator"` slides smoothly beneath the active category.
  - **Grid Transitions:** Subtle opacity + vertical settle (`y: 12 -> 0`) when changing filter tabs via `AnimatePresence mode="popLayout"` (never leaving blank voids).
  - **Image Frame Hover:** Gentle `scale(1.025)` inside `overflow-hidden` screenshot frames (`450ms`).
  - **Process Timeline Step Switch:** Crossfade description panel on active step selection.
- **Hard Guardrails (Accessibility & Phase 1 Bug Fixes):**
  - Wrap app root in `<MotionConfig reducedMotion="user">` in Phase 3.
  - **Never unmount offscreen cards** or trap content at `opacity: 0` during scrolling (keeps `Ctrl+F` and screen readers working at all times).
  - Animate only GPU-friendly properties (`transform`, `opacity`).

---

## 9. Shared Component Guidelines

| Component | Design Specification |
|---|---|
| **Navigation Bar (`Navbar`)** | Sticky `68px` height (`--header-height`), Obsidian `#0E0E11/90` with `backdrop-blur-md` and `1px` bottom hairline `#2A2A33`. Left: crisp `FLUXURIOUS TECH.` wordmark (`Space Grotesk` tracked uppercase). Center/Right: clean `Services` and `Projects` `NavLink`s with subtle active Iris dot/underline, plus compact primary `Contact Us` button (`WhatsApp Direct` or external contact link). Mobile (`< 768px`): crisp right-side drawer (`#16161B`, `max-w-xs`) with focusable close button and smooth slide transition. |
| **Footer (`Footer`)** | Deep Obsidian `#0E0E11` anchored by a top `1px` hairline `#2A2A33`. Compact availability strip at top (`#22C55E` live dot + `Accepting Q2/Q3 Projects • Rapid 4-Week Sprints` + quick WhatsApp & Email chips). 4-column content ledger (Brand summary, Solutions list, Pages/Original links, Thane/Mumbai contact details & studio standards). Bottom copyright bar with **unobstructed** `Back to top` button (no overlapping floating chat launcher!). |
| **Section Headings (`SectionHeader`)** | Optional `JetBrains Mono` uppercase eyebrow (e.g., `01 / SERVICE CATALOG`) with small `16px` Iris leading rule, `Space Grotesk` `h2`, and `DM Sans` lead paragraph capped at `60ch`. Supports `light` and `dark` tone props plus `left` or `split` (title left / subtitle right) alignment. |
| **Category Filters (`CategoryFilterBar`)** | Horizontal hairline-bottomed tab strip (scrollable on narrow mobile with clean edge fade, no wrapping pileup). Shows monospace count badges next to labels (`All 08`, `Development 04`, etc.) with `layoutId` active Iris underline. Proper `role="tablist"`, `role="tab"`, and `aria-selected`. |
| **Case-Study Drawer (`ProjectDetailDrawer`)** | Right-hand slide-over sheet (`max-width: 720px`, `#FCFBF9` or `#16161B` surface, `--shadow-overlay`). Dimmed backdrop (`rgba(14,14,17,0.72)`), `Escape` to close, scroll lock on body, `Close` icon button, high-res framed visual, subtitle/description, optional tech stack & feature cards (rendered strictly when verified in `projectsData.js`), external live link + Vimeo walkthrough link when available, and bottom `Prev / Next Project` navigation strip. |
| **Loading & Hover States** | Use calm pulsing `#E9E6DE` / `#1F1F26` skeleton placeholders for lazy-loaded remote project screenshots with subtle fade-in on `onLoad`, plus graceful fallback blueprint card if a remote image fails to load (`onError`). Hover states rely on border contrast, subtle `translateY(-2px)` lift, and crisp icon motion (`ArrowUpRight` / `ArrowRight`). |
| **Closing CTA (`StudioCtaBand`)** | Consistent conversion block shared at the bottom of **both** `/services` and `/projects` (fixing the original missing CTA on `/projects`). Uses `--gradient-cta` surface, `1px` top hairline accent, concise headline (`Speak directly with our technical team`), body copy, and paired `Chat on WhatsApp` (Primary Iris) + `Book Discovery Call` (Secondary Dark Outline) buttons. |

---

## 10. Services Page Layout Concept & Wireframe (`/services`)

Designed as an **interactive service discovery experience** alternating Obsidian and Bone bands.

### Section-by-Section Wireframe

```text
┌──────────────────────────────────────────────────────────────────────┐
│ [NAV] FLUXURIOUS TECH.          Services   Projects    [Contact Us]  │  Obsidian #0E0E11
├──────────────────────────────────────────────────────────────────────┤
│ 1. INTRODUCTORY HERO (Obsidian #0E0E11 + Subtle Iris Radial)         │
│    Left (7 cols)                      Right (5 cols)                 │
│    -- SERVICES                        ┌──────────────────────────┐   │
│    Everything You Need                │ STUDIO SNAPSHOT (Facts)  │   │
│    to Launch                          │ 08  Core Services        │   │
│    Subheadline (max 52ch)             │ 05  Delivery Steps       │   │
│    [Start Your Project ->]            │ 100% IP Ownership        │   │
│    [View Projects]                    │ Direct Engineer Access   │   │
│                                       └──────────────────────────┘   │
├──────────────────────────────────────────────────────────────────────┤
│ 2. VALUE PILLARS LEDGER (Bone #F5F3EE, Hairline-Divided 4 Cols)      │
│    01 Rapid Delivery | 02 Clean Architecture | 03 100% IP | 04 Direct│
├──────────────────────────────────────────────────────────────────────┤
│ 3. INTERACTIVE SERVICE DISCOVERY (Bone #F5F3EE)                      │
│    01 / SERVICE CATALOG                                              │
│    Everything You Need to Build, Launch & Scale       [Right intro]  │
│    ──────────────────────────────────────────────────────────────    │
│    [All 08] [Development 04] [Design 01] [Business 01] [AI 01] [Mkt] │  Sticky tab bar
│    ┌──────────────────────────────┐ ┌──────────────────────────────┐ │  (layoutId underline)
│    │ [Icon] Popular      5-7 Days │ │ [Icon] Design First 3-5 Days │ │
│    │ Frontend Development         │ │ UI/UX Design                 │ │
│    │ Short description...         │ │ Short description...         │ │
│    │ [React][Next.js][TS][TW]     │ │ [Figma][Protopie][Tokens]    │ │
│    │ • 5 Key Highlights           │ │ • 5 Key Highlights           │ │
│    │ Deliverable: Clean code...   │ │ Deliverable: Figma source... │ │
│    │ [v Sprint Workflow (5)] ->   │ │ [v Sprint Workflow (5)] ->   │ │
│    └──────────────────────────────┘ └──────────────────────────────┘ │
│    ...remaining services in clean 2-col editorial grid...            │
│    (Flagship cards subtly accented with 2px Iris top border)         │
├──────────────────────────────────────────────────────────────────────┤
│ 4. DELIVERY PROCESS RAIL (Obsidian #0E0E11)                          │
│    02 / HOW WE EXECUTE                                               │
│    Our 5-Step Rapid Delivery Method                                  │
│    Timeline Note: Focused deliverables (3-14 days) vs. 4-week sprints│
│    [01 Discovery]─[02 Arch & UI]─[03 Dev]─[04 QA]─[05 Launch]        │
│    ┌─────────────────────────────────────────────────────────────┐   │
│    │ Active Step Detail Panel (crossfades smoothly on click)     │   │
│    │ 01  Discovery & Scope                                       │   │
│    │     Full original step description...                       │   │
│    └─────────────────────────────────────────────────────────────┘   │
├──────────────────────────────────────────────────────────────────────┤
│ 5. EDITORIAL FAQ DIRECTORY (Bone #F5F3EE, 12-Col Asymmetric Split)   │
│    Left Sticky (4 cols)           Right Accordion List (8 cols)      │
│    03 / TRANSPARENCY              [All] [Process] [Tech] [Pricing]   │
│    Frequently Asked               ─────────────────────────────────  │
│    Questions                      + How fast can you build...?       │
│    Concise subtitle...            ─────────────────────────────────  │
│                                   - Do I retain 100% ownership...?   │
│                                     Full answer + 3 highlight pills  │
├──────────────────────────────────────────────────────────────────────┤
│ 6. CLOSING CTA BAND (Charcoal Gradient #16161B -> #1C182B)           │
│    STILL HAVE QUESTIONS?                                             │
│    Speak directly with our technical team                            │
│    [Chat on WhatsApp]   [Book Discovery Call]                        │
├──────────────────────────────────────────────────────────────────────┤
│ [FOOTER] Obsidian #0E0E11 — Unobstructed Back to Top                 │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 11. Projects Page Layout Concept & Wireframe (`/projects`)

Designed as a **premium digital portfolio** with editorial pacing, varied card archetypes, and an accessible case-study drawer.

### Section-by-Section Wireframe

```text
┌──────────────────────────────────────────────────────────────────────┐
│ [NAV] FLUXURIOUS TECH.          Services   Projects    [Contact Us]  │  Obsidian #0E0E11
├──────────────────────────────────────────────────────────────────────┤
│ 1. PORTFOLIO EDITORIAL INTRO (Obsidian #0E0E11 + Subtle Iris Radial) │
│    -- SELECTED WORK                                                  │
│    Bringing Ideas to Life                             13 Projects    │
│    Explore the digital products we've designed...     04 Disciplines │
│    [Start Your Project ->]  [Our Services]                           │
├──────────────────────────────────────────────────────────────────────┤
│ 2. STICKY CATEGORY FILTER RAIL (Obsidian #0E0E11)                    │
│    [All 13] [Web Dev 06] [Web Design 02] [App Dev 02] [Backend 03]   │
│    (layoutId active underline; All 13 default so full scope shows)   │
├──────────────────────────────────────────────────────────────────────┤
│ 3. FEATURED PROJECT SPOTLIGHT (Obsidian #0E0E11)                     │
│    Shown when "All" or "Web Development" is active                   │
│    ┌────────────────────────────────────┐  FEATURED CASE STUDY       │
│    │                                    │  Gamers Tech Republic      │
│    │   16:10 Large Preview Screenshot   │  Premium Esports Cafe Site │
│    │   (Gamers Tech Republic)           │  Full original description │
│    │                                    │  [Next.js][React][TW]...   │
│    └────────────────────────────────────┘  [Inspect Case Study ->]   │
├──────────────────────────────────────────────────────────────────────┤
│ 4. ASYMMETRICAL PORTFOLIO GRID (Bone #F5F3EE)                        │
│    Row A (7 + 5 cols — Wide Landscape + Standard)                    │
│    ┌──────────────────────────────┐ ┌──────────────────────┐         │
│    │ NetWealth India (16:10)      │ │ EmergentOS (4:3)     │         │
│    │ Fintech • Web Dev            │ │ SaaS • Web Dev       │         │
│    └──────────────────────────────┘ └──────────────────────┘         │
│    Row B (4 + 4 + 4 cols — Balanced Trio)                            │
│    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                │
│    │ Bayside      │ │ BlingxBeyond │ │ Gym Website  │                │
│    │ Sports       │ │ Jewelry      │ │ Fitness      │                │
│    └──────────────┘ └──────────────┘ └──────────────┘                │
│    Row C (6 + 6 cols — Web Design Pair)                              │
│    ┌──────────────────────┐ ┌──────────────────────┐                 │
│    │ Aarohan              │ │ Student Dashboard    │                 │
│    │ Education • Design   │ │ Education • Design   │                 │
│    └──────────────────────┘ └──────────────────────┘                 │
│    Row D (4 + 4 + 4 cols — Mobile Portrait Frames + AI Platform)     │
│    ┌──────────────┐ ┌──────────────┐ ┌──────────────┐                │
│    │ [9:16 Phone] │ │ [9:16 Phone] │ │ DreamStack   │                │
│    │ Stylish      │ │ Music App    │ │ AI Builder   │                │
│    └──────────────┘ └──────────────┘ └──────────────┘                │
│    Row E (6 + 6 cols — Architecture Blueprint Cards, no fake images) │
│    ┌──────────────────────┐ ┌──────────────────────┐                 │
│    │ [DB Vector Schematic]│ │ [Cloud Schematic]    │                 │
│    │ Database Management  │ │ Cloud Infrastructure │                 │
│    │ Capability Overview  │ │ Capability Overview  │                 │
│    └──────────────────────┘ └──────────────────────┘                 │
├──────────────────────────────────────────────────────────────────────┤
│ 5. SLIDE-OVER CASE STUDY DRAWER (Triggered on card click)            │
│    - High-res preview / schematic + Escape/X close                   │
│    - Title, category, full original description                      │
│    - Verified tech stack & feature grid (when available in data)     │
│    - Live site link / Vimeo walkthrough link (when available)        │
│    - Previous / Next project navigation                              │
├──────────────────────────────────────────────────────────────────────┤
│ 6. CLOSING CTA BAND (Charcoal Gradient #16161B -> #1C182B)           │
│    HAVE A PROJECT IN MIND?                                           │
│    Speak directly with our technical team                            │
│    [Chat on WhatsApp]   [Book Discovery Call]                        │
├──────────────────────────────────────────────────────────────────────┤
│ [FOOTER] Obsidian #0E0E11 — Unobstructed Back to Top                 │
└──────────────────────────────────────────────────────────────────────┘
```

---

## 12. Responsive Design Principles

| Breakpoint | Range | Layout Adaptations |
|---|---|---|
| **Mobile** | `< 640px` | Single-column editorial flow; `20px` horizontal container padding; horizontally scrollable filter tab rail (no cramped wrapping); stacked hero studio snapshot / KPIs; full-width case-study drawer (`100vw`); accordion-based vertical delivery steps. |
| **Tablet** | `640px – 1023px` | 2-column service & project grids; monotonic `clamp()` display heading sizes (fixing original site's `3.5rem` tablet jump); comfortable touch targets (`>= 44px`). |
| **Desktop** | `1024px – 1279px` | Full 12-column asymmetrical grid activates; horizontal 5-step process rail; sticky FAQ left column; slide-over drawer at `max-w-2xl`. |
| **Wide** | `>= 1280px` | Content remains disciplined inside `max-w-[1240px]` centered container while Obsidian/Bone surface bands bleed full viewport width edge-to-edge for strong architectural framing. |

### Accessibility Baseline
- Native browser cursors preserved across all interactive controls.
- Single semantic `<h1>` per page with logical `<h2>`/`<h3>` nesting inside `<main>`.
- Descriptive `alt` attributes incorporating real project title + discipline (never generic `"Project Screenshot"`).
- Keyboard navigable tabs, accordions, mobile menu, and case-study drawer (`Tab`, `Enter`, `Space`, `Escape`).
