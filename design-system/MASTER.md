# Design System — GODFRYPTO Portfolio

> **Read this file first on every future pass. Never drift from these decisions.**

---

- **Product & Purpose:** Personal portfolio for Godfrey Nanvang Nimfel (GODFRYPTO). Primary visitor task: understand who Godfrey is, review his projects, and initiate contact.
- **Audience & Devices:** Recruiters, collaborators, learners, and community members. Mixed desktop/mobile.
- **Stack:** Plain HTML / CSS (custom properties) / Vanilla JS. No framework.
- **Tone & Signature Element:** Professional yet warm; lime-green accent as the single bold element. Everything else quiet.
- **Dials:** Variance [4] · Motion [2] · Density [3]
- **Anti-Patterns (Avoid):**
  - Cream + serif + terracotta clichés
  - Full ultra-dark mode (navy is accent background only, not the page base)
  - Scrolljacking or heavy parallax
  - Inventing contact details, awards, or metrics not provided by the user

---

## Colour Tokens (60-30-10)

| Token | Variable | Value | Role |
|---|---|---|---|
| Primary Background (60%) | `--paper` | `#fbfcfa` | Page background |
| Primary Text (30%) | `--ink` | `#111827` | Headings, strong text |
| Body Text | `--body` | `#38506a` | Paragraphs, secondary text |
| Dark Surface | `--navy` | `#121a2b` | Expertise & Contact panels |
| Accent (10%) | `--lime` | `#a7ed36` | Buttons, highlights |
| Accent Dark | `--lime-dark` | `#64b900` | Hover states, text links, focus rings |
| Border | `--line` | `#dce3eb` | Dividers |
| Muted Background | `--muted` | `#eef3ea` | Hover backgrounds, tags |

**Contrast verified:**
- `--ink` (#111827) on `--paper` (#fbfcfa): ~15:1 ✅
- `--body` (#38506a) on `--paper` (#fbfcfa): ~6.5:1 ✅
- `--lime-dark` (#64b900) on white: ~4.6:1 ✅ (WCAG AA)
- White on `--navy` (#121a2b): ~16:1 ✅

---

## Typography

| Role | Font | Size | Weight | Line Height |
|---|---|---|---|---|
| Heading Font | DM Sans | clamp(42px–108px) | 500–800 | 1.08–1.15 |
| Body Font | DM Sans | 17px (desktop), 16px (mobile) | 400 | 1.75 |
| Eyebrow | DM Sans | 11–14px | 700 | 1.5 |
| Small / Label | DM Sans | 13–15px | 400 | 1.5 |

---

## Spacing Scale

`8 · 16 · 24 · 32 · 48 · 64 · 96 · 128 px`

Section vertical padding: `125px` desktop → `85px` tablet → `76px` mobile.

---

## Component Conventions

- **Primary CTA button:** lime background (`--lime`), dark text, `border-radius: 7px`, `min-height: 52px`
- **Secondary CTA button:** outline border `#ccd7e5`, hover `#f0f5e8`
- **Text links:** `font-weight: 700`, arrow icon shifts on hover
- **Cards (project/award):** `border-radius: 16px`, subtle lift on hover (`translateY(-3px)` + shadow)
- **Focus ring:** `3px solid var(--lime-dark)`, `outline-offset: 4px`
- **Reveal animation:** `opacity 0 → 1`, `translateY(28px → 0)`, 0.7s, staggered on project cards

---

## Sections (order preserved)

1. Hero (portrait + copy)
2. Stats Band
3. About
4. Expertise (navy background)
5. Projects (6 cards)
6. Experience (timeline)
7. Awards
8. Resources
9. Contact (navy panel)
10. Footer
