# Typography & Visual Presentation Guide — hamedmohamed.dev

> Prepared from 20+ UI/UX, Dark Mode, SaaS, Turkish (`latin-ext`), and Arabic (`RTL`) typography references, audited against the current font setup in `src/app/[lang]/layout.tsx` and `src/app/globals.css`.

---

## 1. Current Audit (`src/app/[lang]/layout.tsx`)

Currently, the site loads **7 separate Google Font families** across every page:

| Language | Display Font | Body Font | Mono Font |
| :--- | :--- | :--- | :--- |
| English (`en`) | `Space Grotesk` | `Inter` | `JetBrains Mono` |
| Turkish (`tr`) | `Plus Jakarta Sans` (`latin-ext`) | `DM Sans` (`latin-ext`) | `JetBrains Mono` (`latin-ext`) |
| Arabic (`ar`) | `Readex Pro` | `IBM Plex Sans Arabic` | `JetBrains Mono` |

### Key Issues Identified
1. **Heavy Font Payload (7 Families):** Loading 7 font families increases font CSS/preload overhead on mobile ad clicks (hurting LCP/PageSpeed).
2. **Unnecessary EN vs TR Split:** `Space Grotesk`, `Plus Jakarta Sans`, and `Inter` all natively support full Turkish `latin-ext` characters (`ğ, ş, ı, İ, ö, ü, ç`). Unifying EN + TR cuts 2 full font families immediately and ensures consistent brand identity across languages.
3. **Local Windows Turbopack Compatibility:** Removing `DM_Sans` also removes the Windows local Turbopack `next/font/google` build quirk.

---

## 2. Three Curated Typography Systems (Pick One)

### Option 1: Systems Engineer / Linear-Vercel *(Recommended)*
- **Display (EN + TR):** `Space Grotesk` (`subsets: ["latin", "latin-ext"]`) — sharp, engineered geometric display feel on dark obsidian.
- **Body (EN + TR):** `Inter` (`subsets: ["latin", "latin-ext"]`) — gold-standard UI/SaaS screen legibility + crisp tabular numerals.
- **Arabic (AR):** `IBM Plex Sans Arabic` (Headings `700` + Body `400/500`) — clean technical multi-script match with `Inter`.
- **Mono / Code / Badges:** `JetBrains Mono` (`subsets: ["latin", "latin-ext"]`).
- **Total Families:** **4** (down from 7).
- **Best For:** Strong dual appeal for Senior Software Engineer recruiters + B2B tech/corporate clients.

### Option 2: Modern Agency / SaaS Premium
- **Display (EN + TR):** `Plus Jakarta Sans` (`subsets: ["latin", "latin-ext"]`) — warmer, refined geometric headings.
- **Body (EN + TR):** `Inter` (`subsets: ["latin", "latin-ext"]`).
- **Arabic (AR):** `Alexandria` (Display) + `IBM Plex Sans Arabic` (Body) — *or `Cairo` for a more commercial Arabic look*.
- **Mono / Code / Badges:** `JetBrains Mono`.
- **Total Families:** **4–5**.
- **Best For:** Warmer, agency-style B2B conversion feel (clinics, restaurants, local brands).

### Option 3: Ultra-Minimalist Monolithic *(Fastest Possible)*
- **Display + Body (EN + TR):** `Inter` only (weight contrast: `700/800` with `-0.03em` tracking for headings, `400` for body).
- **Arabic (AR):** `IBM Plex Sans Arabic` only (`700` headings, `400` body).
- **Mono / Code / Badges:** `JetBrains Mono`.
- **Total Families:** **3** (lowest possible font payload & highest PageSpeed score).
- **Best For:** Stripe / Linear ultra-clean minimalism with zero typographic clutter.

---

## 3. Five Typography Presentation Rules (`globals.css`)

Regardless of which font system is chosen, applying these 5 CSS presentation rules dramatically improves readability and polish on dark mode:

1. **Balanced Headings (`text-wrap: balance`):**
   ```css
   h1, h2, h3 {
     text-wrap: balance;
     line-height: 1.15;
   }
   ```
   Prevents awkward single-word orphan lines on mobile and desktop.

2. **Tabular Numerals (`tabular-nums`):**
   Apply `font-variant-numeric: tabular-nums;` to pricing (`₺19.500`, `$750`), animated Hero counters (`1,713`), and metrics so numbers align cleanly without horizontal jitter.

3. **Optimal Reading Measure (`65ch`):**
   Constrain long-form paragraphs in blog posts, case studies, and service descriptions to `max-width: 65ch` (~60–75 characters per line) to reduce eye fatigue.

4. **Language-Aware Line Height & Tracking:**
   - **EN / TR Headings:** `line-height: 1.15`, `letter-spacing: -0.025em` (tighter tracking prevents dark-mode halation/bloom).
   - **EN / TR Body:** `line-height: 1.6`.
   - **AR Body:** `line-height: 1.75` (extra breathing room for Arabic dots/ascenders) + `letter-spacing: 0 !important`.

5. **Disable Fake Arabic Italics:**
   ```css
   html[lang="ar"] em,
   html[lang="ar"] i {
     font-style: normal;
     font-weight: 600;
   }
   ```
   Prevents browsers from artificially slanting cursive Arabic letters, replacing italic emphasis with clean SemiBold weight.

---

## Status
- **Decision:** **Option 1 (Systems Engineer / Linear-Vercel)** selected and implemented (`Space Grotesk` + `Inter` with `latin-ext` + `IBM Plex Sans Arabic` + `JetBrains Mono` = 4 families down from 7) + all 5 CSS presentation rules (`text-wrap: balance/pretty`, `tabular-nums`, `65ch` prose measure, language-aware line-height/tracking, no fake Arabic italics).
- **Updated Files:** `src/app/[lang]/layout.tsx`, `src/app/globals.css`, `src/components/sections/Hero.tsx`, `src/components/ui/PricingTiers.tsx`, `src/components/ui/ProjectCostCalculator.tsx`.
