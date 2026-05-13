# Dr. Mariam Alawadhi Polyclinic — Website Rebuild Master Plan

> **Project:** mariamalawadhi.com — Full Rebuild  
> **Date:** May 2026  
> **Stack:** Next.js 15 · TypeScript · TailwindCSS · shadcn/ui · Framer Motion · next-intl  
> **Target:** Modern, bilingual (AR/EN), SEO-optimized, premium mental health clinic website

---

## Table of Contents

1. [Extracted Existing Content](#1-extracted-existing-content)
2. [Brand & Design Direction](#2-brand--design-direction)
3. [Website Goals](#3-website-goals)
4. [Information Architecture](#4-information-architecture)
5. [Complete Page Plan](#5-complete-page-plan)
6. [Homepage UX Blueprint](#6-homepage-ux-blueprint)
7. [SEO Strategy](#7-seo-strategy)
8. [Performance Optimization](#8-performance-optimization)
9. [Component Architecture](#9-component-architecture)
10. [Animation & Motion Plan](#10-animation--motion-plan)
11. [Mobile UX Strategy](#11-mobile-ux-strategy)
12. [CMS / Data Strategy](#12-cms--data-strategy)
13. [Folder Structure](#13-folder-structure)
14. [Development Phases](#14-development-phases)
15. [Deployment & Infrastructure](#15-deployment--infrastructure)
16. [Future Scalability](#16-future-scalability)

---

## 1. Extracted Existing Content

> All content extracted from mariamalawadhi.com as of May 2026. This serves as the canonical source for copywriting the new site.

### 1.1 Clinic Overview

| Field | Value |
|---|---|
| Full Name | Dr. Mariam Alawadhi Polyclinic / مستوصف د.مريم العوضي |
| Founded | 2016 |
| Location | 12th Floor, Mazaya Clover Center, Al-Jabriya, Block 1A, Street 1, Kuwait |
| Phone | +965 22269308 / +965 22269307 |
| Email | contact@mariamalawadhi.com |
| WhatsApp | +96596914125 |
| Hours | Sunday–Thursday, 9AM–9PM |
| Closed | Friday & Saturday |
| Booking | Appointment only |
| Social | @dr_mariam_alawadhi (Instagram), @dr_malawadhi (Twitter) |

### 1.2 Mission / Vision / Values

**Mission:**  
Taking care of the human psyche through science and medicine, recognizing that psychotherapy has great importance in societies' evolution.

**Vision:**  
Deliver high-quality mental health services with expanded accessibility while establishing trustworthy, comfortable, and private patient relationships.

**Values:**
- Professional ethics aligned with medical standards and human dignity
- Patient privacy protection during treatment
- Information confidentiality safeguards
- Patient comfort prioritization
- Safety and reassurance
- Community wellness advancement

### 1.3 Team

| Name | Title | Specialization | Credentials |
|---|---|---|---|
| Dr. Mariam Alawadhi | Consultant Psychiatrist | Women's mental health, Consultation-liaison psychiatry | Fellow RCPSC Canada, Canadian Board Certified, Asst. Prof. Kuwait University |
| Dr. Mai Elassy | Senior Specialist Psychiatrist | General adult psychiatry, mood disorders, schizophrenia, OCD, geriatric | PhD Clinical Psychiatry, Asst. Prof. Mansoura University, NIH research |
| Hana Mustafa Alamoudi | Clinical Psychologist | Individual disorders, marital/family issues, integrative psychotherapy | MSc Clinical Psychology (Jordan) |
| Yasmina Edlibi | Counselling Psychologist | Existential psychotherapy, anxiety, isolation, meaninglessness | DCPsych in progress Middlesex London, BPS/BACP member |
| Raghda Faisal Bow | Clinical & Marriage/Family Therapist | DBT, EMDR, Gottman couples therapy, sex therapy | MSc Counselling Psych (Univ. Colorado Denver), only DBT-certified therapist in the Gulf |

### 1.4 Services

#### Core Clinical Services
1. **Mental Illness Evaluation & Diagnosis** — Comprehensive psychiatric assessment using global standards; may include blood tests and genetic analysis
2. **Psychiatric Medications** — Individualized pharmacological treatment plans
3. **Psychological Treatment (Psychotherapy)**
   - Cognitive Behavioral Therapy (CBT)
   - Dialectical Behavior Therapy (DBT)
   - Existential Psychotherapy
   - Couples Therapy
   - Group Therapy
   - Acceptance and Commitment Therapy (ACT)
4. **Counselling & Guidance** — Self-understanding and problem identification
5. **Social Support Sessions** — Group therapy for emotional expression and community

#### Advanced Treatments
6. **rTMS (Repetitive Transcranial Magnetic Stimulation)** — Non-invasive magnetic brain stimulation for treatment-resistant depression
7. **Spravato (Esketamine)** — Nasal spray treatment for depression unresponsive to medication, administered clinically

### 1.5 Conditions Treated

- ADHD
- Anxiety disorders
- Bipolar disorder
- Dementia / Alzheimer's
- Depression
- Eating disorders
- Hoarding disorder
- OCD
- Panic disorder
- Personality disorders
- Phobias
- Postpartum depression
- PTSD
- Psychosis / Schizophrenia
- Sleep disorders
- Social anxiety

### 1.6 FAQ Summary (20 Q&As)

All 20 existing FAQ items are preserved for migration:

1. Cases the clinic treats
2. Marital counseling availability
3. Psychiatrist vs. psychologist difference
4. Who to see first
5. Can I change my psychologist?
6. First appointment process
7. Who can accompany me?
8. Session lengths (psychiatry: 45–50 min initial / 20–30 min follow-up; psychology: 45–60 min)
9. Treatment duration
10. Medical reports and sick leave
11. Insurance (not covered in Kuwait)
12. Affordable alternatives (Kuwait Center for Mental Health)
13. Psychiatric medication addiction risk
14. Addiction treatment (diagnosis only, not treatment)
15. Emergency protocol (48h appointments, hospital for emergencies)
16. Medications during pregnancy/breastfeeding
17. Stopping medication when feeling better (do not stop without doctor)
18. Medications while traveling
19. Medications during Ramadan
20. How to book (WhatsApp: +96596914125)

### 1.7 Media Content

**Podcast:** "بكل صراحة" (Bekal Seraha) — hosted by Dr. Mariam  
Available on: Apple Podcasts, Spotify, Simplecast

**TV Topics (Al-Arabia, Kuwait Today, Chai Al-Doha, etc.):**
- Shopping addiction & compulsive shopping
- Postpartum depression
- Depression during/after pregnancy
- COVID-19 and mental illness
- Mental health in society
- Multiple sclerosis + mental health
- Hoarding disorder
- Women's mental health
- Mental illness diagnosis myths
- Schizophrenia vs. dissociative disorders
- Fear vs. anxiety
- Eating disorders
- Childhood anxiety
- Violence against women
- Sexual harassment
- Self-understanding
- Mental health and dermatological conditions

### 1.8 Old Navigation (for reference — NOT to replicate)

`Home / Team / We Share / Services / Blog / Media / Contact / FAQ`

**Changes applied in new site:**
- "We Share" → **deleted entirely** (no equivalent in new site)
- "Blog" → renamed to **Resources**
- "Media" → preserved but restructured
- New additions: **Conditions**, **Gallery**, **Reviews**

---

## 2. Brand & Design Direction

### 2.1 Logo Analysis

The new logo (monogram "m" in handwritten script + bilingual wordmark) establishes:
- **Personality:** Personal, warm, humanistic — not corporate
- **Tone:** Confident minimalism
- **Language:** Equal Arabic/English treatment (Arabic set first)
- **Weight:** Light-to-medium strokes — avoid heavy UI elements

### 2.2 Color Palette

```
Primary:
  --charcoal:        #2B2B2B   ← logo ink color / primary text
  --charcoal-soft:   #3D3D3D   ← secondary text

Backgrounds:
  --warm-white:      #FAFAF8   ← main background
  --warm-gray:       #F3F1EE   ← alternate section background
  --warm-gray-deep:  #E9E6E1   ← card borders / dividers

Accent (Sage):
  --sage:            #8A9E8E   ← primary accent (trust, calm, health)
  --sage-light:      #C5D3C7   ← hover states / subtle highlights
  --sage-dark:       #5E7862   ← active states / headings accent

Secondary Accent (Dusty Rose — Women's Health sections):
  --rose:            #C4A09A   ← women's health pages only
  --rose-light:      #E8D5D2   ← light accent

Utility:
  --error:           #B84A4A
  --success:         #5E7862
  --muted:           #9A9690
  --border:          #DDD9D4
```

**Design rule:** Use charcoal on warm-white. Sage as interactive accent. Rose only on women's health contexts. Never use pure `#000000` or `#FFFFFF`.

### 2.3 Typography

```
Display / Hero:       Cormorant Garamond (serif) — elegant, premium, calm
                      Weights: 300, 400, 500
                      Arabic equivalent: Lateef or Noto Naskh Arabic

Body / UI:            Inter (sans-serif) — readable, medical, clean
                      Weights: 400, 500, 600
                      Arabic equivalent: IBM Plex Arabic

Monospace (code/data): JetBrains Mono (internal use only)
```

**Typography Scale (rem):**
```
--text-xs:    0.75rem   (12px)
--text-sm:    0.875rem  (14px)
--text-base:  1rem      (16px)
--text-lg:    1.125rem  (18px)
--text-xl:    1.25rem   (20px)
--text-2xl:   1.5rem    (24px)
--text-3xl:   1.875rem  (30px)
--text-4xl:   2.25rem   (36px)
--text-5xl:   3rem      (48px)
--text-6xl:   3.75rem   (60px)
--text-7xl:   4.5rem    (72px)
```

### 2.4 Spacing System

```
Base unit: 4px (0.25rem)
Section padding: 96px vertical (6rem) desktop / 64px mobile
Component gap:   24px–48px
Card padding:    32px desktop / 24px mobile
Max content width: 1280px
Text column max: 680px (readability)
```

### 2.5 Design Principles

| Principle | Application |
|---|---|
| Generous whitespace | Never fill every pixel. Breathe. |
| Soft shadows | `box-shadow: 0 2px 20px rgba(0,0,0,0.06)` only |
| Rounded corners | `border-radius: 12px` cards / `8px` inputs / `999px` pills |
| No gradients | Flat color surfaces only. Gradients only in hero overlays (subtle). |
| Borders are optional | Use space and shadow instead of heavy borders |
| Images: warm tone | Apply slight warm tone filter or use warm stock photography |
| Icons: line style | Lucide React — consistent stroke weight 1.5px |

### 2.6 Emotional Design Direction

The site should evoke:
- **Safety** — you are in good hands
- **Calm** — no anxiety-inducing UI patterns
- **Privacy** — discretion is respected
- **Competence** — evidence-based, medically credible
- **Warmth** — human, not robotic

Avoid: rotating animations, loud colors, pop-ups, countdown timers, flashing elements, generic stock photo of crying people.

### 2.7 Accessibility Guidelines

- WCAG 2.2 AA minimum (target AAA where feasible)
- Minimum contrast ratio: 4.5:1 text / 3:1 UI components
- All images: descriptive `alt` text in both AR/EN
- Keyboard navigable: full tab order, visible focus rings
- Screen reader: ARIA labels on all interactive elements
- Reduce motion: respect `prefers-reduced-motion` in all Framer Motion config
- Font size minimum: 16px body, 14px labels
- Touch targets minimum: 44×44px
- RTL layout: full CSS logical properties support

---

## 3. Website Goals

### 3.1 Conversion Goals

| Goal | KPI | Target |
|---|---|---|
| WhatsApp appointment clicks | Click-through rate | >8% homepage visitors |
| Contact form submissions | Submissions/week | Baseline + 40% |
| Phone call intent clicks | Click-through | Track via GA4 |
| Service page to CTA | Funnel completion | >25% |
| Resource downloads | Downloads/month | 200+ |

### 3.2 Trust Goals

- Display all doctor credentials prominently
- Show clinic establishment year (2016)
- Surface privacy-first messaging
- Display real testimonials (with patient consent)
- Show media appearances and podcast as authority signals
- FAQ reduces friction and pre-qualifies patients

### 3.3 SEO Goals

- Rank #1 in Kuwait for: "psychiatrist Kuwait", "mental health clinic Kuwait", "علاج نفسي الكويت"
- Rank top 3 for all condition-specific terms (e.g., "depression treatment Kuwait")
- Arabic search visibility parity with English
- Featured snippet capture for FAQ content
- Local pack appearance for Kuwait searches

### 3.4 Mobile UX Goals

- < 3 seconds LCP on 4G connection
- Zero layout shift (CLS < 0.1)
- Thumb-reachable primary CTAs
- Single-tap WhatsApp contact
- Smooth scroll, no jank

### 3.5 Patient Experience Goals

- Patient lands, understands services in < 30 seconds
- Clear path: condition → relevant service → doctor → book
- Bilingual toggle never breaks layout or content
- No form longer than 5 fields
- Emergency contact always visible

---

## 4. Information Architecture

### 4.1 Full Sitemap

```
/                              → Home
├── /about                     → About the Clinic
│   ├── /about/mission         → Mission, Vision, Values
│   └── /about/clinic          → Clinic Overview & Facilities
│
├── /team                      → All Team Members
│   ├── /team/dr-mariam-alawadhi
│   ├── /team/dr-mai-elassy
│   ├── /team/hana-alamoudi
│   ├── /team/yasmina-edlibi
│   └── /team/raghda-bow
│
├── /services                  → Services Overview
│   ├── /services/psychiatry
│   ├── /services/psychotherapy
│   ├── /services/cbт
│   ├── /services/dbt
│   ├── /services/act
│   ├── /services/couples-therapy
│   ├── /services/group-therapy
│   ├── /services/counselling
│   ├── /services/rtms
│   └── /services/spravato
│
├── /conditions                → Conditions Treated Overview
│   ├── /conditions/depression
│   ├── /conditions/anxiety
│   ├── /conditions/ptsd
│   ├── /conditions/adhd
│   ├── /conditions/bipolar-disorder
│   ├── /conditions/ocd
│   ├── /conditions/sleep-disorders
│   ├── /conditions/postpartum-depression
│   ├── /conditions/schizophrenia
│   ├── /conditions/personality-disorders
│   ├── /conditions/eating-disorders
│   ├── /conditions/social-anxiety
│   └── /conditions/dementia
│
├── /womens-health             → Women's Mental Health Hub
│
├── /resources                 → Resources Hub
│   ├── /resources/articles
│   ├── /resources/videos
│   ├── /resources/podcast
│   ├── /resources/guides
│   └── /resources/[slug]      → Individual resource
│
├── /gallery                   → Clinic Gallery
│
├── /media                     → Media & Press
│
├── /faq                       → FAQ
│
├── /reviews                   → Patient Reviews & Testimonials
│
├── /contact                   → Contact
│
├── /book                      → Book Appointment
│
├── /emergency                 → Emergency Resources
│
├── /privacy                   → Privacy Policy
└── /terms                     → Terms of Service
```

### 4.2 Navigation Structure

**Primary Navigation (Desktop):**
```
[Logo]  Home  About  Services  Conditions  Resources  Gallery  Team  FAQ  Contact  [AR/EN]  [Book Appointment ▶]
```

**Primary Navigation (Mobile — Bottom Sheet / Slide-in):**
```
Hamburger → full-screen overlay
Home / Services / Conditions / Team / Resources / Gallery / FAQ / Contact
Sticky bottom bar: [WhatsApp] [Book Now]
```

**Secondary (utility) navigation (top bar on desktop):**
```
📞 +965 2226 9308  |  📍 Al-Jabriya, Kuwait  |  🕘 Sun–Thu 9AM–9PM  |  [AR | EN]
```

### 4.3 Footer Structure

```
Column 1: Logo + tagline + social links + language toggle
Column 2: Quick Links (Home, About, Team, Services, Conditions)
Column 3: Resources (Articles, Videos, Podcast, FAQ, Gallery)
Column 4: Contact (Address, Phone, WhatsApp, Email, Hours)
Bottom bar: © 2026 Dr. Mariam Alawadhi Polyclinic | Privacy Policy | Terms
```

### 4.4 Breadcrumb Strategy

- All pages depth > 1 show breadcrumbs
- JSON-LD BreadcrumbList schema on every page
- Format: `Home > Services > CBT Therapy`
- Arabic: `الرئيسية > الخدمات > العلاج السلوكي المعرفي`

### 4.5 Internal Linking Strategy

```
Home          → Services, Conditions, Team, Book
Services      → Related conditions, Relevant team member, Book
Conditions    → Related services, FAQ items, Book
Team members  → Their services, Conditions they treat
Resources     → Related services, Related conditions, Related team member
FAQ           → Related services, Contact
Women's Health→ Related team (Dr. Mariam), Related services
```

---

## 5. Complete Page Plan

### 5.1 Home Page

| Field | Detail |
|---|---|
| Purpose | Convert first-time visitors; establish trust; route to services |
| Audience | All — patients, families, referrals |
| Key CTA | Book Appointment + WhatsApp |
| SEO target | "mental health clinic Kuwait", "psychiatrist Kuwait", "مستوصف نفسي الكويت" |

**Sections:**
1. Hero — Headline, subline, dual CTA (Book / WhatsApp), clinic ambient image
2. Trust bar — Founded 2016, 5 specialists, 7 therapy types, Kuwait's only Gulf DBT therapist
3. Services preview — 6 cards (CBT, DBT, rTMS, Spravato, Psychiatry, Couples)
4. About snippet — 2-sentence mission + "Learn more" link
5. Conditions treated — Icon grid of 12 conditions
6. Meet the team — 3 doctor cards (Dr. Mariam featured)
7. Women's mental health spotlight — Dedicated CTA block
8. Testimonials — 3-card slider
9. Resources preview — 3 latest resource cards
10. Media strip — Podcast + TV appearance logos
11. FAQ preview — 4 most common questions (accordion)
12. Final CTA — "Ready to take the first step?"
13. Contact strip — Phone / WhatsApp / Location

---

### 5.2 About Page

| Field | Detail |
|---|---|
| Purpose | Establish clinic credibility and human story |
| Audience | First-time visitors doing research |
| Key CTA | Meet the Team |
| SEO target | "about Mariam Alawadhi clinic", "mental health Kuwait 2016" |

**Sections:**
1. Page hero — Clinic interior photo + "About Us" heading
2. Our story — Founded 2016, Dr. Mariam's journey, why this clinic exists
3. Mission, Vision, Values — 3-column or tabbed layout
4. Clinic philosophy — Patient-first, privacy-first, science-based
5. Our approach — Evidence-based therapies explained briefly
6. Credentials & affiliations — Medical board logos
7. CTA — View the Team

---

### 5.3 Team Page

| Field | Detail |
|---|---|
| Purpose | Build trust through qualified professionals |
| Audience | Patients comparing providers |
| Key CTA | Book with [Doctor Name] |
| SEO target | "Dr. Mariam Alawadhi psychiatrist", "DBT therapist Kuwait" |

**Sections:**
1. Page intro — "Meet our specialists"
2. Featured card — Dr. Mariam (larger, more detail)
3. Team grid — 4 remaining members
4. Individual detail — Modal or expand-in-place or dedicated page
5. Each member card contains: Photo, Name, Title, Specialization tags, Credentials, Languages, Book button

**Each team member detail page (`/team/[slug]`):**
- Full bio
- Credentials timeline
- Specializations (tagged)
- Therapy types practiced
- Languages
- Book appointment CTA
- Related services

---

### 5.4 Services Page

| Field | Detail |
|---|---|
| Purpose | Help patients understand what's available |
| Audience | Patients comparing therapy types |
| Key CTA | Learn more → Book |
| SEO target | "CBT therapy Kuwait", "rTMS Kuwait", "DBT Kuwait" |

**Sections:**
1. Page intro — "How we help"
2. Service categories (tabs or section headers):
   - Assessment & Diagnosis
   - Psychiatric Treatment
   - Psychotherapy
   - Advanced Treatments (rTMS, Spravato)
3. Service cards with icons, 2-line description, "Learn More" link

**Each service detail page (`/services/[slug]`):**
- Hero with service name + icon
- What it is (plain language)
- Who it's for (condition tags)
- What to expect (session format, duration)
- Which team member offers this
- Related conditions
- FAQ items related to this service
- Book CTA

---

### 5.5 Conditions Page

| Field | Detail |
|---|---|
| Purpose | Help patients find their condition and discover relevant services |
| Audience | Patients searching by symptom/diagnosis |
| Key CTA | Find the right treatment |
| SEO target | "depression treatment Kuwait", "anxiety clinic Kuwait", "PTSD therapy Kuwait" |

**Sections:**
1. Page intro — "We understand what you're going through"
2. Searchable / filterable condition grid (A–Z or by category)
3. Categories: Mood Disorders / Anxiety / Trauma / Neurological / Women's Health / Other

**Each condition detail page (`/conditions/[slug]`):**
- Plain-language explanation of the condition
- Symptoms overview
- How we treat it (linked services)
- Which team members specialize in this
- FAQs about this condition
- Related resources (articles, videos)
- Book appointment CTA
- Emergency note if relevant (e.g., on depression/PTSD pages)

---

### 5.6 Women's Mental Health Page

| Field | Detail |
|---|---|
| Purpose | Dedicated hub for women-specific mental health — a unique clinic differentiator |
| Audience | Women, mothers, families |
| Key CTA | Book with Dr. Mariam |
| SEO target | "women's mental health Kuwait", "postpartum depression Kuwait", "نساء الصحة النفسية الكويت" |

**Sections:**
1. Hero — Warm, calm imagery, "You are not alone" messaging
2. Dr. Mariam profile — Only women's mental health specialist psychiatrist in Kuwait (unique claim)
3. Conditions specific to women:
   - Postpartum depression
   - Premenstrual dysphoric disorder
   - Pregnancy-related anxiety
   - Menopause mental health
   - Depression during pregnancy
4. Related services — CBT, couples therapy, medication management
5. Privacy guarantee — Discreet, safe environment
6. Book appointment CTA

---

### 5.7 Resources Page

| Field | Detail |
|---|---|
| Purpose | Educational hub; SEO content machine; trust builder |
| Audience | All — patients, families, curious public |
| Key CTA | Explore by category |
| SEO target | Long-tail: "what is CBT", "how to treat anxiety Kuwait", "rTMS explained" |

**Section "Resources" — UX Rationale:**

The old "Blog" section is replaced here. Renaming to **Resources** because:
- "Blog" implies personal opinions; patients trust medical resources, not blogs
- "Resources" signals credibility, usefulness, and reference-quality content
- Better for Arabic SEO: "موارد" or "مركز المعرفة"
- Patients and families search for educational material, not entertainment posts
- "Resources" opens the door to multiple content types (articles, videos, guides, PDFs)

**Category Structure:**
- Articles / Mental Health Guides
- Videos (TV appearances + original content)
- Podcast (Bekal Seraha episodes)
- Women's Health
- Downloadable Guides

**UI Approach — Recommended: "Magazine + Tab Filter" hybrid**

| Approach | Layout | Mobile | SEO | Best For |
|---|---|---|---|---|
| **Magazine + Tab Filter (Recommended)** | Featured hero article + card grid below + category tabs | Vertical scroll, tabs become horizontal scroll | Strong — category pages index separately | Primary content hub |
| Card Grid | 3-column responsive grid | 1-column | Good | Volume content |
| Category Tabs | Filter by type, all same level | Tab scroll | Moderate | When categories are equal |
| Apple-style Minimal | Large typography, generous whitespace, alternating left/right | Full-width stacks | Good | High-prestige feel |
| Bento Grid | Mixed sizes, masonry-like | Collapses to list | Good for visual variety | Visual-first content |
| Searchable Library | Search + filter sidebar | Bottom sheet filter | Very strong (intent signals) | Large volume (100+ items) |

**Sections:**
1. Page hero — "Knowledge is part of healing"
2. Category tabs: All / Articles / Videos / Podcast / Women's Health / Guides
3. Featured resource — large card with image
4. Resource grid — 3 columns desktop / 1 column mobile
5. Doctor-authored badge on Dr. Mariam's content
6. Related resources at bottom of each resource

**Individual Resource page (`/resources/[slug]`):**
- Full content (MDX)
- Author byline (with team photo)
- Category tag
- Reading time
- Related resources
- Related condition/service links
- Share button (WhatsApp + copy link)
- Book appointment CTA

---

### 5.8 Gallery Page

| Field | Detail |
|---|---|
| Purpose | Reduce patient anxiety before visiting; show professionalism; humanize the clinic |
| Audience | First-time potential patients; families |
| Key CTA | Book a visit |
| SEO target | "Mariam Alawadhi clinic photos", "mental health clinic Kuwait interior" |

**Gallery UX Approach — Recommended: "Masonry + Lightbox + Categories"**

| Approach | Layout | Mobile | Trust Value |
|---|---|---|---|
| **Masonry + Lightbox (Recommended)** | Variable height tiles in 3 columns | 2-column masonry | High — feels editorial and premium |
| Minimal Grid | Equal-size tiles, generous gap | 1-column | High — Apple-like clean |
| Category tabs | Grouped by room/topic | Swipeable tabs | Medium — organized |
| Video-first | Clinic walkthrough video hero + photos below | Full-width video | Very high — immersive |

**Gallery Categories:**
- Reception & Waiting Area
- Therapy Rooms
- Consultation Rooms
- rTMS Treatment Room
- Staff & Team
- Events & Workshops
- Clinic Environment

**Sections:**
1. Page hero — "A calm, private space designed for healing"
2. Category filter tabs
3. Masonry photo grid with hover overlay (alt text shown on hover)
4. Lightbox viewer with keyboard navigation (left/right arrows)
5. Video section (if clinic walkthrough video exists)
6. "Book a visit" CTA

---

### 5.9 Media Page

| Field | Detail |
|---|---|
| Purpose | Establish Dr. Mariam as a thought leader and media personality |
| Audience | Journalists, referrals, patients doing research |
| Key CTA | Listen to the podcast |
| SEO target | "Dr. Mariam Alawadhi podcast", "بكل صراحة بودكاست" |

**Sections:**
1. Page intro — "Dr. Mariam in the media"
2. Podcast section — "بكل صراحة" hero card with Apple/Spotify/Simplecast links
3. TV appearances grid — Video thumbnails by topic (shopping addiction, postpartum, etc.)
4. Press mentions (if applicable)
5. Interview topics index — filterable by topic

---

### 5.10 FAQ Page

| Field | Detail |
|---|---|
| Purpose | Answer pre-visit questions; reduce friction; SEO (FAQ schema) |
| Audience | All |
| Key CTA | Still have questions? Contact us |
| SEO target | All 20 FAQ questions as individual schema entries |

**Sections:**
1. Page intro
2. Category tabs: General / Appointments / Treatment / Medications / Insurance / Emergency
3. Accordion FAQ items (all 20 migrated, plus new ones added)
4. "Didn't find your answer?" → Contact CTA
5. WhatsApp quick contact

---

### 5.11 Contact Page

| Field | Detail |
|---|---|
| Purpose | Enable appointment booking and general inquiries |
| Audience | All |
| Key CTA | WhatsApp / Contact form |
| SEO target | "contact mental health clinic Kuwait", "book appointment Mariam Alawadhi" |

**Sections:**
1. Contact details block (phone, WhatsApp, email, address, hours)
2. Contact form (Name, Phone/WhatsApp, Service interest, Message — max 5 fields)
3. WhatsApp direct link (pre-filled message)
4. Embedded Google Map
5. Appointment-only note
6. FAQ link

---

### 5.12 Book Appointment Page

| Field | Detail |
|---|---|
| Purpose | Streamlined appointment intent capture |
| Audience | Ready-to-book patients |
| Key CTA | Submit / WhatsApp |
| SEO target | "book appointment psychiatrist Kuwait" |

**Sections:**
1. Minimal form: Name, Phone, Service type, Preferred doctor (optional), Notes
2. WhatsApp alternative (pre-filled)
3. What happens next — 3-step explainer
4. Privacy assurance statement

---

### 5.13 Emergency Page

| Field | Detail |
|---|---|
| Purpose | Provide immediate support pathways |
| Audience | Patients in crisis |
| Key CTA | Call now / Go to hospital |
| SEO target | "mental health emergency Kuwait" |

**Sections:**
1. Clear, calm header: "If you need immediate help"
2. Steps: 1) Contact someone you trust, 2) Call nearest hospital, 3) Book urgent appointment (48h)
3. Emergency contacts (clinic + Kuwait government mental health)
4. No judgment messaging

---

### 5.14 Reviews / Testimonials Page

| Field | Detail |
|---|---|
| Purpose | Social proof — increase conversion |
| Audience | Undecided patients |
| Key CTA | Share your experience / Book |

**Sections:**
1. Aggregate rating display (if sourced from Google/platform)
2. Testimonial cards — patient first name, treatment type (anonymous OK), quote
3. Video testimonials (if available)
4. Google Reviews embed or link
5. "Share your experience" link

---

### 5.15 Privacy Policy & Terms

Standard legal pages. Use clean, readable formatting. Emphasize patient data confidentiality prominently — this is a differentiator for a mental health clinic.

---

## 6. Homepage UX Blueprint

```
┌─────────────────────────────────────────────────────────────┐
│ UTILITY BAR: Phone | Hours | Location | [AR] [EN]           │
├─────────────────────────────────────────────────────────────┤
│ NAVBAR: Logo | Nav items | [Book Appointment] button        │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  HERO SECTION                                               │
│  ──────────────────────────────────────────────            │
│  Ambient clinic image (full-width, warm tone)              │
│  Overlay: warm-white 40% gradient from bottom              │
│                                                             │
│  Heading (Cormorant, 64px):                                │
│  "Your mental health journey begins here"                  │
│  "رحلتك نحو الصحة النفسية تبدأ هنا"                       │
│                                                             │
│  Subheading (Inter 18px):                                  │
│  "Expert psychiatric care, compassionate therapy,          │
│   and advanced treatments in Kuwait since 2016"            │
│                                                             │
│  [Book Appointment]  [WhatsApp Us]                         │
│                                                             │
│  ↓ Scroll                                                  │
├─────────────────────────────────────────────────────────────┤
│ TRUST BAR (horizontal strip, warm-gray bg)                 │
│ 🏥 Est. 2016 | 👥 5 Specialists | 🧠 7 Therapy Types      │
│ 🌍 Gulf's only DBT-certified | 🔒 Full Confidentiality     │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│ SERVICES SECTION                                           │
│ Heading: "How we can help"                                 │
│ Subheading: "Evidence-based care for lasting change"       │
│                                                             │
│ ┌──────┐ ┌──────┐ ┌──────┐                               │
│ │ CBT  │ │ DBT  │ │ rTMS │                               │
│ └──────┘ └──────┘ └──────┘                               │
│ ┌──────┐ ┌──────┐ ┌──────┐                               │
│ │ ACT  │ │Coupl.│ │Sprav.│                               │
│ └──────┘ └──────┘ └──────┘                               │
│                                                             │
│ [View all services →]                                      │
├─────────────────────────────────────────────────────────────┤
│ ABOUT SNIPPET (50/50 split: text left, clinic image right) │
│ "Caring for Kuwait's mental health since 2016"             │
│ 2–3 lines of mission text                                  │
│ [About us →]                                               │
├─────────────────────────────────────────────────────────────┤
│ CONDITIONS TREATED (icon grid, 4-col desktop / 2-col mob)  │
│ Depression · Anxiety · PTSD · ADHD · Bipolar · OCD · ...  │
│ [See all conditions →]                                     │
├─────────────────────────────────────────────────────────────┤
│ WOMEN'S MENTAL HEALTH SPOTLIGHT                            │
│ Sage-toned full-width section                              │
│ "Kuwait's only women's mental health specialist"           │
│ Dr. Mariam photo + credentials                             │
│ [Women's Mental Health →]                                  │
├─────────────────────────────────────────────────────────────┤
│ MEET THE TEAM (3 cards, horizontal scroll mobile)          │
│ Dr. Mariam · Dr. Mai · Raghda Bow                         │
│ [Meet all specialists →]                                   │
├─────────────────────────────────────────────────────────────┤
│ TESTIMONIALS (card slider, 3 visible desktop / 1 mobile)   │
│ Anonymous patient quotes with treatment type label         │
├─────────────────────────────────────────────────────────────┤
│ RESOURCES PREVIEW (3 cards — article/video/podcast)        │
│ "Knowledge is part of healing"                             │
│ [Explore resources →]                                      │
├─────────────────────────────────────────────────────────────┤
│ MEDIA STRIP (logos/thumbnails of TV appearances + podcast) │
│ "As seen on" + program logos                               │
├─────────────────────────────────────────────────────────────┤
│ FAQ PREVIEW (4 questions, accordion)                       │
│ [View all FAQs →]                                          │
├─────────────────────────────────────────────────────────────┤
│ FINAL CTA (full-width, sage background)                    │
│ "Ready to take the first step?"                            │
│ [Book Appointment]  [WhatsApp Us]                          │
├─────────────────────────────────────────────────────────────┤
│ FOOTER                                                      │
└─────────────────────────────────────────────────────────────┘
```

**Mobile Homepage Notes:**
- Hero: Full-screen, heading at 36px, single "Book Appointment" CTA
- Trust bar: Horizontal scroll (no wrapping)
- Service cards: Horizontal scroll (no grid)
- Team: Horizontal scroll
- Sticky bottom bar: WhatsApp icon (left) + "Book Now" button (right)

---

## 7. SEO Strategy

### 7.1 Technical SEO

```typescript
// app/[locale]/layout.tsx — base metadata
export const metadata: Metadata = {
  metadataBase: new URL('https://www.mariamalawadhi.com'),
  alternates: {
    languages: {
      'en': '/en',
      'ar': '/ar',
    }
  },
  openGraph: {
    siteName: 'Dr. Mariam Alawadhi Polyclinic',
    locale: 'en_KW',
    type: 'website',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true }
  }
}
```

**Checklist:**
- [ ] `robots.txt` — allow all, disallow `/api/`, sitemap reference
- [ ] `sitemap.xml` — dynamic, auto-generated, all locales
- [ ] `hreflang` — `en` and `ar` on every page pair
- [ ] Canonical URLs on every page
- [ ] 404 page (custom, with search and CTA)
- [ ] No duplicate content across locales
- [ ] Core Web Vitals: LCP < 2.5s, CLS < 0.1, INP < 200ms
- [ ] HTTPS enforced (Vercel handles this)
- [ ] Schema markup on every page

### 7.2 JSON-LD Schema Markup

```typescript
// MedicalClinic schema on homepage and about page
const clinicSchema = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "Dr. Mariam Alawadhi Polyclinic",
  "alternateName": "مستوصف د.مريم العوضي",
  "url": "https://www.mariamalawadhi.com",
  "logo": "https://www.mariamalawadhi.com/logo.png",
  "description": "Mental health clinic in Kuwait offering psychiatry, psychotherapy, CBT, DBT, rTMS, and Spravato treatments.",
  "foundingDate": "2016",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "12th Floor, Mazaya Clover Center, Block 1A, Street 1, Al-Jabriya",
    "addressLocality": "Kuwait City",
    "addressCountry": "KW"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 29.3375, "longitude": 47.9783 },
  "telephone": "+96522269308",
  "email": "contact@mariamalawadhi.com",
  "openingHours": "Su-Th 09:00-21:00",
  "medicalSpecialty": ["Psychiatry", "Psychotherapy", "MentalHealth"],
  "availableService": [
    { "@type": "MedicalTherapy", "name": "CBT" },
    { "@type": "MedicalTherapy", "name": "DBT" },
    { "@type": "MedicalTherapy", "name": "rTMS" },
    { "@type": "MedicalTherapy", "name": "Spravato" }
  ],
  "sameAs": [
    "https://www.instagram.com/dr_mariam_alawadhi",
    "https://twitter.com/dr_malawadhi"
  ]
}

// Person schema for each doctor
const doctorSchema = {
  "@context": "https://schema.org",
  "@type": "Physician",
  "name": "Dr. Mariam Alawadhi",
  "medicalSpecialty": "Psychiatry",
  "knowsLanguage": ["ar", "en"],
  "worksFor": { "@type": "MedicalClinic", "name": "Dr. Mariam Alawadhi Polyclinic" }
}

// FAQPage schema
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [/* all 20 Q&A items */]
}

// BreadcrumbList on all inner pages
// Article schema on each resource page
```

### 7.3 URL Strategy

| Pattern | Example |
|---|---|
| English | `/en/services/cbt-therapy` |
| Arabic | `/ar/services/العلاج-السلوكي-المعرفي` |
| Conditions | `/en/conditions/depression` |
| Team | `/en/team/dr-mariam-alawadhi` |
| Resources | `/en/resources/what-is-depression` |

- All slugs: lowercase, hyphenated, no special characters
- Arabic slugs: transliterated or Arabic Unicode (both acceptable; choose one and be consistent)
- No trailing slashes
- No query params for navigation

### 7.4 Local SEO (Kuwait)

- Google Business Profile: verified, complete, photo gallery added
- NAP consistency: Name/Address/Phone identical on website, GMB, directories
- Kuwait-specific keywords in page copy: "Kuwait", "Al-Jabriya", "Mazaya Clover"
- Reviews: prompt patients to leave Google reviews
- Local link building: Kuwait Medical Association, Kuwait University, press articles
- Arabic-first meta descriptions for Arabic pages

### 7.5 Target Keywords

**High Priority (English):**
- psychiatrist Kuwait
- mental health clinic Kuwait
- CBT therapy Kuwait
- DBT therapist Kuwait Gulf
- rTMS treatment Kuwait
- depression treatment Kuwait
- anxiety treatment Kuwait
- postpartum depression Kuwait
- women's mental health Kuwait
- PTSD therapy Kuwait

**High Priority (Arabic):**
- طبيب نفسي الكويت
- علاج نفسي الكويت
- عيادة الصحة النفسية الكويت
- اكتئاب ما بعد الولادة الكويت
- صحة المرأة النفسية الكويت
- DBT الكويت
- rTMS الكويت

### 7.6 Content Clustering

```
Pillar: Mental Health Kuwait
  └─ CBT Kuwait (cluster)
  └─ DBT Kuwait (cluster)
  └─ Depression Treatment Kuwait (cluster)
  └─ Anxiety Treatment Kuwait (cluster)

Pillar: Women's Mental Health Kuwait
  └─ Postpartum Depression Kuwait
  └─ Pregnancy Mental Health Kuwait
  └─ Women's Therapy Kuwait

Pillar: Advanced Treatments Kuwait
  └─ rTMS Kuwait
  └─ Spravato Kuwait
```

### 7.7 Dynamic Metadata Per Page

```typescript
// Each page exports generateMetadata
export async function generateMetadata({ params }): Promise<Metadata> {
  return {
    title: `CBT Therapy in Kuwait | Dr. Mariam Alawadhi Polyclinic`,
    description: `Cognitive Behavioral Therapy (CBT) by certified specialists in Al-Jabriya, Kuwait. Book your appointment today.`,
    openGraph: {
      title: `CBT Therapy Kuwait`,
      description: `...`,
      images: [{ url: '/og/cbt.jpg', width: 1200, height: 630 }]
    }
  }
}
```

---

## 8. Performance Optimization

### 8.1 Core Web Vitals Targets

| Metric | Target | Strategy |
|---|---|---|
| LCP (Largest Contentful Paint) | < 2.5s | Preload hero image, static generation |
| CLS (Cumulative Layout Shift) | < 0.1 | Reserve image dimensions, no dynamic injection |
| INP (Interaction to Next Paint) | < 200ms | Minimize JS bundle, defer non-critical |
| TTFB (Time to First Byte) | < 600ms | Vercel Edge, ISR for content pages |

### 8.2 Image Optimization

```typescript
// Always use next/image
import Image from 'next/image'

// Hero images: priority prop, explicit width/height
<Image src="/hero.jpg" alt="..." width={1920} height={1080} priority />

// Below fold: lazy load (default)
<Image src="/doctor.jpg" alt="..." width={400} height={500} />

// Format: WebP + AVIF via next/image automatic conversion
// Sizes: responsive srcset via sizes prop
// Clinic photos: compress to < 200KB before upload
```

### 8.3 Caching Strategy

| Content Type | Strategy | Revalidation |
|---|---|---|
| Homepage | ISR (Static + revalidate) | 60 seconds |
| Service pages | SSG (fully static) | On deploy |
| Team pages | SSG | On deploy |
| Resources | ISR | 300 seconds |
| Gallery | ISR | 3600 seconds |
| Contact | SSG | On deploy |

### 8.4 Code Splitting

- Dynamic imports for heavy components (Gallery lightbox, video player, maps)
- Route-level code splitting (automatic with App Router)
- Tree-shake shadcn/ui — import only used components
- Framer Motion: `LazyMotion` with `domAnimation` feature set only

```typescript
// Dynamic import pattern
const GalleryLightbox = dynamic(() => import('@/components/gallery/lightbox'), {
  loading: () => <div className="animate-pulse bg-warm-gray h-96" />,
  ssr: false,
})
```

### 8.5 Font Optimization

```typescript
// app/fonts.ts
import { Inter, Cormorant_Garamond } from 'next/font/google'

export const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500'],
  display: 'swap',
  variable: '--font-cormorant',
})

// Arabic fonts via local font files (not Google Fonts CDN)
// to avoid GDPR-adjacent privacy concerns for Kuwait patients
```

---

## 9. Component Architecture

### 9.1 Component Hierarchy

```
src/components/
├── layout/
│   ├── Navbar.tsx           ← sticky, transparent→solid on scroll
│   ├── NavbarMobile.tsx     ← slide-in overlay
│   ├── Footer.tsx
│   ├── UtilityBar.tsx       ← top contact strip
│   └── LanguageToggle.tsx
│
├── ui/                      ← shadcn/ui + custom primitives
│   ├── Button.tsx
│   ├── Badge.tsx
│   ├── Card.tsx
│   ├── Accordion.tsx
│   └── ...
│
├── sections/                ← page section components
│   ├── Hero.tsx
│   ├── TrustBar.tsx
│   ├── ServicesGrid.tsx
│   ├── ConditionsGrid.tsx
│   ├── TeamHighlight.tsx
│   ├── TestimonialSlider.tsx
│   ├── ResourcesPreview.tsx
│   ├── MediaStrip.tsx
│   ├── FAQPreview.tsx
│   └── CTABlock.tsx
│
├── doctors/
│   ├── DoctorCard.tsx       ← compact card for grid
│   ├── DoctorDetail.tsx     ← full profile layout
│   └── DoctorCredentials.tsx
│
├── services/
│   ├── ServiceCard.tsx
│   └── ServiceDetail.tsx
│
├── conditions/
│   ├── ConditionCard.tsx
│   └── ConditionDetail.tsx
│
├── resources/
│   ├── ResourceCard.tsx
│   ├── ResourceGrid.tsx
│   ├── ResourceHero.tsx
│   └── ResourceFilter.tsx
│
├── gallery/
│   ├── GalleryGrid.tsx      ← masonry layout
│   ├── GalleryLightbox.tsx  ← dynamic import
│   └── GalleryCategory.tsx
│
├── faq/
│   ├── FAQAccordion.tsx
│   └── FAQCategory.tsx
│
├── contact/
│   ├── ContactForm.tsx      ← react-hook-form + zod
│   ├── ContactDetails.tsx
│   └── MapEmbed.tsx         ← dynamic import
│
├── media/
│   ├── PodcastCard.tsx
│   └── TVAppearanceCard.tsx
│
├── testimonials/
│   └── TestimonialCard.tsx
│
└── global/
    ├── WhatsAppFAB.tsx      ← floating action button
    ├── StickyMobileCTA.tsx  ← mobile bottom bar
    ├── SEOHead.tsx
    ├── SchemaOrg.tsx
    ├── PageTransition.tsx
    └── RTLProvider.tsx
```

### 9.2 WhatsApp Floating Button

```typescript
// components/global/WhatsAppFAB.tsx
// Always visible, bottom-right, above mobile navigation
// Pre-filled message: "مرحباً، أود حجز موعد" / "Hello, I'd like to book an appointment"
// Links to: https://wa.me/96596914125?text=...
// Hidden on /emergency page (replaced by emergency contacts)
```

### 9.3 Sticky Mobile CTA

```typescript
// Mobile only (md:hidden)
// Fixed bottom bar: z-50
// Left: WhatsApp icon button (green)
// Right: "Book Appointment" button (charcoal)
// Hides when footer is in view
```

---

## 10. Animation & Motion Plan

### 10.1 Principles

- **Calm over dramatic** — 200–400ms durations, ease-out curves
- **Respect system preferences** — always check `prefers-reduced-motion`
- **Purpose-driven** — every animation guides attention or confirms interaction
- **Never block content** — animations are additive, not gatekeeping

### 10.2 Global Framer Motion Config

```typescript
// components/providers/MotionProvider.tsx
import { LazyMotion, domAnimation } from 'framer-motion'

// Use domAnimation only — avoids loading full motion bundle
// Saves ~10KB gzipped

// Reduced motion utility
const prefersReducedMotion = useReducedMotion()
const transition = prefersReducedMotion 
  ? { duration: 0 } 
  : { duration: 0.3, ease: 'easeOut' }
```

### 10.3 Animation Library

```typescript
// animations/variants.ts

export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } }
}

export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.3 } }
}

export const staggerContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } }
}

export const cardHover = {
  rest: { scale: 1, boxShadow: '0 2px 20px rgba(0,0,0,0.06)' },
  hover: { scale: 1.02, boxShadow: '0 8px 40px rgba(0,0,0,0.10)', transition: { duration: 0.2 } }
}

export const pageTransition = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } },
  exit: { opacity: 0, y: -8, transition: { duration: 0.2 } }
}
```

### 10.4 Scroll Animations

- **Section reveal:** `fadeUp` + `staggerContainer` on card grids (triggered by `whileInView`)
- **Trust bar numbers:** Count-up animation (only if `prefers-reduced-motion` is off)
- **Hero text:** Staggered line reveal, 0.08s delay between lines
- **Navigation:** Background blur appears after 60px scroll

### 10.5 Micro-interactions

| Element | Interaction |
|---|---|
| Nav links | Underline slide-in from left, 150ms |
| Buttons | Scale 0.97 on press, 150ms |
| Cards | Lift shadow on hover, scale 1.02, 200ms |
| FAQ accordion | Smooth height expand, 300ms ease |
| Language toggle | Crossfade, 200ms |
| Form fields | Border color transition on focus, 150ms |
| WhatsApp FAB | Pulse ring every 4 seconds (subtle) |

### 10.6 Page Transitions

```typescript
// Use AnimatePresence in root layout
// Transition: fadeUp (y: 8 → 0), 350ms
// Applied to main content area only — navbar/footer stay static
```

---

## 11. Mobile UX Strategy

### 11.1 Mobile Navigation

- **Pattern:** Hamburger icon → full-screen overlay slide-in from right
- **Content:** Logo + nav links (large, 24px) + Language toggle + WhatsApp + Book Now
- **Close:** X button top-right + tap outside + swipe left
- **Animation:** 300ms slide with subtle backdrop blur

### 11.2 Sticky CTA Strategy

- **Mobile only:** Fixed bottom bar (56px height)
- **Left:** WhatsApp icon (40×40px touch target)
- **Right:** "Book Appointment" pill button (full remaining width)
- **Disappears:** When booking form or contact section is in viewport
- **Z-index:** 50 (above content, below modals)

### 11.3 Touch-Friendly Layouts

- All tap targets: minimum 44×44px
- Card grids: single column on mobile, gentle horizontal scroll for previews
- FAQ accordion: large tap area (full row, not just chevron)
- Form inputs: 16px font minimum (prevents iOS zoom)
- Gallery: swipeable with momentum
- Team cards: horizontal scroll with snap points

### 11.4 Mobile Performance

- First paint: skeleton screens on ISR pages
- No layout shift from images (always set width/height)
- Defer all below-fold content with `loading="lazy"`
- Fonts: preloaded in `<head>`, `display: swap`
- No third-party scripts on critical path (defer analytics, maps)

---

## 12. CMS / Data Strategy

### 12.1 Recommendation: Sanity CMS

**Recommended:** Sanity v3

| Feature | Why Sanity |
|---|---|
| Bilingual (AR/EN) | First-class i18n field support |
| Content types | Flexible schema for resources, team, services |
| Image pipeline | Sanity CDN with transformations |
| Real-time preview | Next.js draft mode integration |
| Developer experience | TypeScript SDK, GROQ queries |
| Hosting | Fully managed, no infra needed |
| Cost | Free tier covers this clinic's volume |

**Alternatives:**
- **Payload CMS** — self-hosted, more control, TypeScript-native
- **Strapi v5** — open source, REST/GraphQL, good for teams already familiar with it

### 12.2 Content Models

```typescript
// sanity/schemas/

// Team Member
{
  name: 'teamMember',
  fields: [
    { name: 'slug', type: 'slug' },
    { name: 'name', type: 'internationalizedArrayString' },
    { name: 'title', type: 'internationalizedArrayString' },
    { name: 'bio', type: 'internationalizedArrayPortableText' },
    { name: 'photo', type: 'image' },
    { name: 'credentials', type: 'array', of: [{ type: 'string' }] },
    { name: 'specializations', type: 'array', of: [{ type: 'reference', to: [{ type: 'service' }] }] },
    { name: 'languages', type: 'array', of: [{ type: 'string' }] },
    { name: 'order', type: 'number' },
  ]
}

// Service
{
  name: 'service',
  fields: [
    { name: 'slug', type: 'slug' },
    { name: 'title', type: 'internationalizedArrayString' },
    { name: 'description', type: 'internationalizedArrayPortableText' },
    { name: 'icon', type: 'string' }, // Lucide icon name
    { name: 'conditions', type: 'array', of: [{ type: 'reference', to: [{ type: 'condition' }] }] },
    { name: 'team', type: 'array', of: [{ type: 'reference', to: [{ type: 'teamMember' }] }] },
    { name: 'isAdvanced', type: 'boolean' },
  ]
}

// Resource (replaces Blog)
{
  name: 'resource',
  fields: [
    { name: 'slug', type: 'slug' },
    { name: 'title', type: 'internationalizedArrayString' },
    { name: 'excerpt', type: 'internationalizedArrayText' },
    { name: 'body', type: 'internationalizedArrayPortableText' },
    { name: 'category', type: 'string', options: { list: ['article', 'video', 'podcast', 'guide', 'womens-health'] }},
    { name: 'author', type: 'reference', to: [{ type: 'teamMember' }] },
    { name: 'coverImage', type: 'image' },
    { name: 'videoUrl', type: 'url' },
    { name: 'conditions', type: 'array', of: [{ type: 'reference', to: [{ type: 'condition' }] }] },
    { name: 'publishedAt', type: 'datetime' },
    { name: 'featured', type: 'boolean' },
  ]
}

// Gallery Image
{
  name: 'galleryImage',
  fields: [
    { name: 'image', type: 'image' },
    { name: 'alt', type: 'internationalizedArrayString' },
    { name: 'category', type: 'string', options: { list: ['reception', 'therapy-room', 'rtms-room', 'team', 'events', 'exterior'] }},
    { name: 'order', type: 'number' },
  ]
}

// FAQ Item
{
  name: 'faqItem',
  fields: [
    { name: 'question', type: 'internationalizedArrayString' },
    { name: 'answer', type: 'internationalizedArrayPortableText' },
    { name: 'category', type: 'string', options: { list: ['general', 'appointments', 'treatment', 'medications', 'insurance', 'emergency'] }},
    { name: 'order', type: 'number' },
  ]
}
```

### 12.3 Localization

- `next-intl` handles routing and message translation
- UI strings: JSON translation files in `/messages/en.json` and `/messages/ar.json`
- Content: Sanity `internationalizedArray` plugin for bilingual fields
- RTL: `dir="rtl"` on `<html>` when locale is `ar`, via next-intl middleware

---

## 13. Folder Structure

```
alawadhi-website/
├── app/
│   └── [locale]/                    ← next-intl locale routing
│       ├── layout.tsx               ← root layout with providers
│       ├── page.tsx                 ← home
│       ├── about/
│       │   └── page.tsx
│       ├── team/
│       │   ├── page.tsx
│       │   └── [slug]/page.tsx
│       ├── services/
│       │   ├── page.tsx
│       │   └── [slug]/page.tsx
│       ├── conditions/
│       │   ├── page.tsx
│       │   └── [slug]/page.tsx
│       ├── womens-health/
│       │   └── page.tsx
│       ├── resources/
│       │   ├── page.tsx
│       │   └── [slug]/page.tsx
│       ├── gallery/
│       │   └── page.tsx
│       ├── media/
│       │   └── page.tsx
│       ├── faq/
│       │   └── page.tsx
│       ├── contact/
│       │   └── page.tsx
│       ├── book/
│       │   └── page.tsx
│       ├── emergency/
│       │   └── page.tsx
│       ├── reviews/
│       │   └── page.tsx
│       ├── privacy/
│       │   └── page.tsx
│       └── terms/
│           └── page.tsx
│
├── components/
│   ├── layout/
│   ├── sections/
│   ├── ui/                          ← shadcn/ui components
│   ├── doctors/
│   ├── services/
│   ├── conditions/
│   ├── resources/
│   ├── gallery/
│   ├── faq/
│   ├── contact/
│   ├── media/
│   ├── testimonials/
│   └── global/
│
├── lib/
│   ├── sanity/
│   │   ├── client.ts
│   │   ├── queries.ts               ← GROQ queries
│   │   └── image.ts                 ← image URL builder
│   ├── i18n/
│   │   └── navigation.ts
│   ├── schema/                      ← Zod schemas
│   │   ├── contact-form.ts
│   │   └── book-form.ts
│   └── utils.ts
│
├── messages/
│   ├── en.json                      ← UI strings English
│   └── ar.json                      ← UI strings Arabic
│
├── animations/
│   └── variants.ts                  ← Framer Motion variants
│
├── hooks/
│   ├── useReducedMotion.ts
│   ├── useScrollProgress.ts
│   └── useMediaQuery.ts
│
├── types/
│   ├── sanity.ts                    ← generated from Sanity schema
│   ├── team.ts
│   ├── service.ts
│   └── resource.ts
│
├── public/
│   ├── images/
│   │   ├── og/                      ← OpenGraph images
│   │   ├── logo/
│   │   └── team/                    ← static team photos (fallback)
│   ├── fonts/                       ← self-hosted Arabic fonts
│   ├── robots.txt
│   └── manifest.webmanifest
│
├── sanity/                          ← Sanity Studio (if co-located)
│   ├── schemas/
│   └── sanity.config.ts
│
├── middleware.ts                    ← next-intl locale detection
├── next.config.ts
├── tailwind.config.ts
├── tsconfig.json
└── .env.local
```

---

## 14. Development Phases

### Phase 1 — Foundation (Weeks 1–2)

**Goal:** Working skeleton with design system, routing, i18n

- [ ] Initialize Next.js 15 project with TypeScript
- [ ] Configure Tailwind with custom design tokens (colors, fonts, spacing)
- [ ] Install and configure shadcn/ui
- [ ] Set up next-intl (EN + AR routing, RTL support)
- [ ] Configure custom fonts (Inter, Cormorant Garamond, IBM Plex Arabic)
- [ ] Build Navbar, Footer, UtilityBar, LanguageToggle
- [ ] Build WhatsApp FAB and StickyMobileCTA
- [ ] Set up Framer Motion with LazyMotion and reduced-motion support
- [ ] Create animation variants library
- [ ] Implement page transition wrapper
- [ ] Set up base SEO metadata structure
- [ ] Configure `robots.txt` and dynamic `sitemap.xml`
- [ ] Write all reusable UI primitives (Button, Card, Badge, Accordion)

**Deliverable:** Empty but navigable site with correct branding

---

### Phase 2 — Core Pages (Weeks 3–5)

**Goal:** All pages live with static/hardcoded content

- [ ] Home page (all sections)
- [ ] About page
- [ ] Team page + individual team member pages (5 members)
- [ ] Services overview page + 10 service detail pages
- [ ] Conditions overview page + 13 condition detail pages
- [ ] Women's Mental Health page
- [ ] FAQ page (all 20 Q&As migrated + FAQ schema)
- [ ] Contact page + contact form (react-hook-form + zod)
- [ ] Book Appointment page
- [ ] Emergency page
- [ ] Media page
- [ ] Gallery page (placeholder images)
- [ ] Resources page (placeholder cards)
- [ ] Reviews/Testimonials page
- [ ] Privacy Policy + Terms pages
- [ ] 404 custom page

**Deliverable:** Fully navigable site, ready for content team review

---

### Phase 3 — CMS Integration (Weeks 6–7)

**Goal:** All content managed via Sanity CMS

- [ ] Set up Sanity project + studio
- [ ] Define all schemas (team, service, condition, resource, faq, gallery)
- [ ] Migrate all hardcoded content to Sanity
- [ ] Connect pages to Sanity via GROQ queries
- [ ] Set up ISR for content-heavy pages
- [ ] Enable Sanity draft mode + Next.js preview
- [ ] Upload all clinic images to Sanity
- [ ] Add i18n fields to all content types
- [ ] Enter all Arabic translations in Sanity

**Deliverable:** Content team can self-manage all site content

---

### Phase 4 — SEO & Analytics (Week 8)

**Goal:** Full SEO implementation

- [ ] Dynamic `generateMetadata` on every page (EN + AR)
- [ ] All JSON-LD schemas implemented (MedicalClinic, Physician, FAQPage, BreadcrumbList, Article)
- [ ] OpenGraph images for all major pages
- [ ] `hreflang` tags verified
- [ ] Canonical URLs on all pages
- [ ] Google Analytics 4 configured
- [ ] Google Search Console verified
- [ ] Submit XML sitemap to GSC
- [ ] Google Business Profile updated with website link
- [ ] Internal linking audit
- [ ] Keyword placement audit on all key pages

**Deliverable:** Site is fully indexed and tracked

---

### Phase 5 — Optimization (Week 9)

**Goal:** Pass Core Web Vitals, accessibility audit

- [ ] Lighthouse audit: score > 90 on all pages (Performance, Accessibility, SEO, Best Practices)
- [ ] LCP < 2.5s verified on mobile 4G
- [ ] CLS = 0 verified
- [ ] WCAG 2.2 AA compliance audit (axe DevTools)
- [ ] All images: WebP, correct sizes, alt text
- [ ] Lazy loading verified on all below-fold content
- [ ] Bundle analyzer run — remove unused dependencies
- [ ] Arabic font loading verified (no FOUT)
- [ ] Form validation tested (contact + booking)
- [ ] Cross-browser testing (Safari, Chrome, Firefox, Samsung Internet)
- [ ] RTL layout verified on all pages

**Deliverable:** Site passes all quality benchmarks

---

### Phase 6 — Deployment (Week 10)

**Goal:** Production launch

- [ ] Configure Vercel project + custom domain
- [ ] Set up environment variables in Vercel
- [ ] Configure security headers (`next.config.ts`)
- [ ] Enable Vercel Analytics + Speed Insights
- [ ] Set up Sentry error tracking
- [ ] Configure Vercel Cron for sitemap revalidation
- [ ] DNS cutover from old site
- [ ] 301 redirects from old URLs to new URLs
- [ ] Post-launch smoke test (all pages, forms, WhatsApp links, phone links)
- [ ] Monitor Core Web Vitals for 48h post-launch

**Deliverable:** Site live at mariamalawadhi.com

---

## 15. Deployment & Infrastructure

### 15.1 Vercel Setup

```typescript
// next.config.ts
const nextConfig = {
  headers: async () => [
    {
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'X-XSS-Protection', value: '1; mode=block' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        {
          key: 'Content-Security-Policy',
          value: "default-src 'self'; img-src 'self' data: https://cdn.sanity.io; script-src 'self' 'unsafe-eval' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; font-src 'self' data:; connect-src 'self' https://api.sanity.io;"
        }
      ]
    }
  ],
  redirects: async () => [
    // Old URL → New URL redirects
    { source: '/blog', destination: '/en/resources', permanent: true },
    { source: '/blog/:slug', destination: '/en/resources/:slug', permanent: true },
  ]
}
```

### 15.2 Analytics & Monitoring

| Tool | Purpose |
|---|---|
| Vercel Analytics | Page views, Web Vitals |
| Google Analytics 4 | User behavior, conversion tracking |
| Google Search Console | Search performance, indexing |
| Sentry | Runtime error tracking |
| Vercel Speed Insights | Real-user performance data |

### 15.3 Old URL Redirect Map

| Old URL | New URL |
|---|---|
| `/blog` | `/en/resources` |
| `/blog/*` | `/en/resources/*` |
| `/services` | `/en/services` |
| `/team` | `/en/team` |
| `/media` | `/en/media` |
| `/contact` | `/en/contact` |
| `/faq` | `/en/faq` |

---

## 16. Future Scalability

### 16.1 Online Booking System

- **Phase 1 (current):** Form → WhatsApp handoff
- **Phase 2:** Integrated booking (Cal.com or custom) — doctor availability, appointment type selection, confirmation email
- **Phase 3:** Patient portal — appointment history, prescription requests, secure messaging

### 16.2 Telehealth Integration

- Embed a video consultation platform (Whereby, Daily.co) in a secure patient portal
- Booking flow adds "In-person" vs. "Online" option
- Separate consent form for online sessions

### 16.3 Online Payment

- Payment gateway integration (Kuwait: KNET, Stripe with Kuwait card support)
- Pre-payment for appointment booking
- Invoice generation for medical report requests

### 16.4 AI Chatbot

- Mental health triage chatbot (symptom → service suggestion)
- Boundaries: never provide diagnosis or medical advice
- Integration: WhatsApp Business API or embedded chat widget
- Escalation: always routes to human contact

### 16.5 Multi-Clinic Expansion

- Architecture is CMS-driven — adding locations means adding a `location` field to Sanity
- Location-specific pages: `/en/locations/al-jabriya`
- Location-specific Google Business Profiles
- Structured data updated with multiple `@type: MedicalClinic` entries

### 16.6 Patient Resources Portal (Authenticated)

- Next.js with Auth.js (NextAuth v5)
- Protected routes for downloadable guides, session notes
- Doctor-to-patient messaging (HIPAA-equivalent)

---

## Appendix A: Resource Section Naming Decision

| Option | SEO Value | Patient Trust | Clarity | Recommendation |
|---|---|---|---|---|
| **Resources** | High | High | High | ✅ **Use this** |
| Knowledge Center | Medium | Medium | Medium | Second choice |
| Mental Wellness Hub | Low | High | Medium | Third |
| Learning Center | Medium | Medium | High | Alternative |
| Insights | Low | Low | Medium | No |
| Blog | High (brand) | Low | High | Avoid |

**Final choice: "Resources"**  
Arabic: "الموارد" or "مركز المعرفة" (Knowledge Center — more premium in Arabic)

---

## Appendix B: Suggested User Journeys

### Journey 1: Anxious first-timer (most common)
```
Google: "psychiatrist Kuwait" 
→ Home (hero + trust bar)
→ Conditions: Anxiety
→ Services: CBT
→ Team: Yasmina Edlibi
→ FAQ: "What happens at my first appointment?"
→ Book page → WhatsApp
```

### Journey 2: Postpartum depression — referred by OB
```
Google: "postpartum depression Kuwait"
→ Women's Mental Health page
→ About Dr. Mariam (credentials)
→ Contact → WhatsApp
```

### Journey 3: Family member researching for a loved one
```
Google: "depression treatment clinic Kuwait"
→ Home
→ About (trust/privacy)
→ FAQ: insurance, session lengths, who can accompany
→ Contact form
```

### Journey 4: rTMS research
```
Google: "rTMS treatment Kuwait"
→ Services: rTMS detail page
→ Team: Dr. Mariam / Dr. Mai
→ Book appointment
```

---

## Appendix C: Bilingual Navigation Labels

| English | Arabic |
|---|---|
| Home | الرئيسية |
| About | من نحن |
| Services | الخدمات |
| Conditions | الحالات التي نعالجها |
| Resources | الموارد |
| Gallery | معرض الصور |
| Team | فريقنا |
| FAQ | الأسئلة الشائعة |
| Contact | اتصل بنا |
| Book Appointment | احجز موعداً |
| Women's Health | صحة المرأة |
| Media | الإعلام |
| Reviews | آراء المرضى |
| Emergency | الطوارئ |
