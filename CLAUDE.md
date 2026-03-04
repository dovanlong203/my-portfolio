# Portfolio Project — Claude Context

## Project Overview
Personal portfolio landing page for a **Business Analyst** built with **Next.js 16 + Tailwind CSS v4 + TypeScript**.

**Live dev:** `npm run dev` → http://localhost:3000
**Build:** `npm run build` (must run from `C:/Users/jits-laptop/portfolio/` — see path warning below)

---

## Design System — Bento Grid Dark

| Token | Value |
|---|---|
| Background | `#09090B` (`zinc-950`) |
| Card | `#18181B` (`zinc-900`) |
| Card hover | `#27272A` (`zinc-800`) |
| Border | `#3F3F46` (`zinc-700`) |
| Accent | `#10B981` (`emerald-500`) |
| Text primary | `#FAFAFA` (`zinc-50`) |
| Text muted | `#A1A1AA` (`zinc-400`) |
| Text dimmer | `#71717A` (`zinc-500`) |
| Font | Inter (Google Fonts, variable: `--font-inter`) |

**Style rules:**
- Bento grid layout with `rounded-3xl` cards
- Hover: `translateY(-2px)` + border lightens (`.bento-card` CSS class)
- Transitions: `150ms` duration
- Accent glow: `rgba(16,185,129,0.15)` box-shadow
- All icons: inline SVG (no emoji icons)
- All clickable elements: `cursor-pointer`
- `prefers-reduced-motion` respected in `globals.css`

---

## File Structure

```
src/
└── app/
    ├── layout.tsx     — Root layout, Inter font, metadata, dark bg
    ├── globals.css    — Tailwind v4 import, custom scrollbar, .gradient-text, .bento-card, .glow-emerald, @keyframes fadeUp
    └── page.tsx       — ALL content (single file, "use client")
```

**`page.tsx` structure (top → bottom):**
1. Icon components (inline SVG): `IconLinkedIn`, `IconGitHub`, `IconEmail`, `IconMap`, `IconBriefcase`, `IconChart`, `IconExternalLink`, `IconArrow`, `IconCheck`
2. Data constants: `skills[]`, `projects[]`, `stats[]`
3. `Navbar` — fixed floating, backdrop-blur, mobile hamburger
4. `HeroSection` — 5-card bento grid (identity, stats, info, social links)
5. `SkillsSection` — 4 category cards with skill chip badges
6. `ProjectsSection` — bento grid (first card is wide `md:col-span-2`)
7. `ContactSection` — form with success state + direct contact cards
8. `Footer` — copyright + social icon links
9. `Home` — assembles all sections

---

## Personalisation Targets

Update these data constants near the top of `src/app/page.tsx`:

```ts
// Name shown in hero
"Alex Nguyen"

// Stats array
const stats = [{ value: "3+", label: "Years Experience" }, ...]

// Skills array — 4 categories
const skills = [{ category: "Analytics & BI", items: [...] }, ...]

// Projects array — set wide: true on the first card for full-width
const projects = [{ title, description, tags, metric, wide }, ...]
```

Also update in the JSX:
- Hero badge text: `"Available for new opportunities"`
- Location: `"Ho Chi Minh City, VN"`
- Current role: `"Senior BA at FinTech Co."`
- Specialization: `"Data Analysis · BPMN"`
- LinkedIn/GitHub/Email href values
- Footer copyright name
- Metadata in `layout.tsx`

---

## Key Technical Notes

### Tailwind v4 (important differences from v3)
- Config: `@import "tailwindcss"` in `globals.css` (no `tailwind.config.js`)
- Custom theme via `@theme inline {}` block
- PostCSS handled by `@tailwindcss/postcss`

### Next.js 16 Turbopack Warning
- Turbopack **panics on Unicode/Vietnamese characters** in the project path
- This project lives at `C:/Users/jits-laptop/portfolio/` (ASCII path) — safe ✓
- The source also exists at the OneDrive path (`Desktop/claudethings/portfolio/`) but **cannot be built there**
- Do NOT move the project back to the OneDrive folder

### `"use client"` directive
- The entire `page.tsx` is a Client Component (required for `useState` in Navbar mobile menu and Contact form)
- If extracting server components in future, split accordingly

---

## Commands

```bash
npm run dev      # Start dev server at localhost:3000
npm run build    # Production build (Turbopack)
npm run lint     # ESLint check
```

---

## Sections Checklist

- [x] Navbar (floating, glassmorphism, mobile menu)
- [x] Hero (bento grid: identity + stats + info + social)
- [x] Skills (4 category cards with chip badges)
- [x] Projects (bento grid, metric badges, hover effects)
- [x] Contact (form with success state, direct contact cards)
- [x] Footer

## UX Rules Applied
- Min touch targets 44×44px on all interactive elements
- `cursor-pointer` on all clickable cards/links
- Focus states via Tailwind's `focus:ring` utilities
- `prefers-reduced-motion` disables animations
- All images/icons have `aria-label` or `aria-hidden`
- Form inputs have `<label htmlFor>` associations
- Section headings use `aria-labelledby`
- Color contrast: zinc-400 minimum on zinc-900 background (passes 4.5:1)
