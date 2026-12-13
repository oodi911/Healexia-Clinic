# Healexia Clinic — Website Design System

**Version:** 1.0 (visual prototype)  
**Status:** Implemented in the public Website frontend; pending clinic/brand approval before production publishing.

## 1. Design intent

Create a premium, warm, editorial wellness experience that communicates the clinic's supplied positioning: **Health Beyond Weight, Care Beyond Diets** and **Nutrition & Nutritional Psychology**. The visual language should feel human, calm, thoughtful and confident—not like a generic hospital template, weight-loss funnel or beauty landing page.

Reference interpretation:
- **GetLayers:** use distinct, composed visual layers and purposeful hero/section composition; do not copy a template or add effects for their own sake. GetLayers describes templates, sections, gradients and 3D scenes as composable layers. Source: https://www.getlayers.ai/docs
- **React Bits:** use expressive motion sparingly; its own guidance recommends only two or three effects per page, lighter mobile alternatives and testing on real devices. This prototype uses CSS/IntersectionObserver reveals and avoids heavy WebGL effects. Source: https://www.reactbits.dev/get-started/introduction
- **Motion accessibility:** respect `prefers-reduced-motion`; replace or remove large movement for users requesting reduced motion. Source: https://motion.dev/docs/react-accessibility
- **shadcn/ui theming principles:** use semantic design tokens and CSS variables so future components can share a coherent theme. Source: https://ui.shadcn.com/docs/theming

The Awwwards, Land-book, SiteInspire, Dribbble and other galleries supplied by the clinic are inspiration sources, not evidence that any specific design has been copied or independently audited.

## 2. Brand foundations

- Brand: Healexia Clinic.
- Supplied brand mark: `Website/Frontend/assets/healexia-logo.webp`.
- Supplied brand banner: `Website/Frontend/assets/healexia-brand-banner.webp`.
- Brand line: “Health Beyond Weight, Care Beyond Diets”.
- Supplied positioning: “Nutrition & Nutritional Psychology”; “Healing Emotional Eating with DBT & CBT”; “Where mind & body heal together”.
- Visual cues: peach, blush, coral, warm cream, soft black, elegant editorial serif wordmark.
- Avoid: clinical blue defaults, aggressive weight-loss language, before/after imagery, body-shaming visuals, unsupported clinical outcome claims, invented team credentials or testimonials.

## 3. Color tokens

| Token | Value | Usage |
|---|---|---|
| `--ink` | `#211815` | Primary text, dark CTA, footer |
| `--ink-soft` | `#463832` | Secondary strong text |
| `--muted` | `#796A63` | Body copy and supporting text |
| `--peach` | `#F4C4B5` | Brand accent |
| `--blush` | `#F8E6DC` | Warm surfaces |
| `--coral` | `#C8796C` | Accent, icon, highlights |
| `--coral-dark` | `#A95F55` | Emphasis and hover states |
| `--cream` | `#FCF7F1` | Section background |
| `--paper` | `#FFFDFA` | Main canvas |
| `--line` | `#E9DDD4` | Dividers and borders |
| `--sage` | `#DFE4D6` | Reserved supporting accent |

Use ink/paper for primary contrast. Coral is an accent, not the default for long text. Check actual contrast for every final component and state before production; color token selection alone does not establish WCAG conformance.

## 4. Typography

- English UI/body: DM Sans, weights 400–700.
- Editorial headings: Playfair Display, weights 500–600, italic 500.
- Arabic UI/body: IBM Plex Sans Arabic, weights 400–700.
- Fallbacks: Arial/Georgia for English and Tahoma for Arabic.
- Display headings: responsive `clamp()` scale, tight leading, restrained negative tracking.
- Body: 12–16px on desktop depending on hierarchy, generous 1.7–1.9 line height.
- Arabic needs a separate final typographic review for shaping, line breaks, punctuation, and baseline alignment.

## 5. Layout and spacing

- Maximum content width: 1180px.
- Desktop page gutters: 6–7vw, with a 32px content minimum.
- Mobile gutters: 24px.
- Header: 92px desktop / 72px mobile; sticky with translucent paper surface.
- Section vertical spacing: approximately 100–126px desktop / 76–80px mobile.
- Grid: 12-column mental model; implemented with CSS Grid layouts tailored to each section.
- Borders: 1px warm neutral lines; corners are mostly square/editorial with circular icon motifs.

## 6. Components

- Header/navigation: sticky, responsive, keyboard-operable mobile menu, anchor links, language switch.
- Primary CTA: dark ink surface, light text, arrow affordance, subtle hover lift.
- Secondary link: underline treatment with coral arrow.
- Hero: split composition, editorial headline, supplied brand banner crop, floating note.
- Section kicker: numbered eyebrow with letter spacing.
- Service row: index, abstract icon, title, concise description, hover arrow.
- Principle strip: three compact statements.
- Journey step: numbered editorial list.
- Location card: stylized map illustration plus real Google Maps directions link.
- Floating contact CTA: WhatsApp entry point.
- Footer: brand, statement, contact action, legal/copyright line.

## 7. Motion system

- Motion intent: calm, low-amplitude and supportive.
- Reveal: opacity + 22px vertical translation, 750ms, custom ease; triggered once by IntersectionObserver.
- Stagger: one modest 140ms delay on selected hero artwork only.
- Hover: 200–300ms; avoid large scale or continuous movement.
- No auto-playing video, cursor replacement, heavy WebGL, or scroll-jacking.
- Under `prefers-reduced-motion: reduce`, reveal elements are shown immediately and motion/scroll transitions are disabled.
- On mobile, keep the same light reveal pattern; no GPU-heavy effects are used.

## 8. Responsive behavior

- Desktop: 2-column hero, editorial split sections, horizontal service rows.
- Tablet: tighten gutters and columns; preserve readable line lengths.
- Mobile: single-column hero and content, compact nav drawer, stacked location/visit sections, floating WhatsApp action.
- Breakpoints currently used: 900px and 680px. Revisit with device testing and analytics after deployment.

## 9. Localization and direction

- English is the initial default language.
- A client-side EN/AR toggle switches document language and direction and remembers the choice in localStorage.
- All supplied content strings in this prototype have English and Arabic variants.
- Arabic is a first implementation, not a final translation approval. The clinic must review wording, grammar and clinical terminology.
- Check RTL alignment, icon direction, navigation, mixed English brand names, phone numbers, map labels and punctuation in a dedicated QA pass.

## 10. Content and CMS governance

Current service categories are limited to information supplied by the clinic:
1. Nutrition.
2. Nutritional Psychology.
3. Emotional Eating Support (DBT/CBT-informed wording).

The descriptions in the prototype are introductory draft copy, not clinical protocols or claims. Do not add diagnoses, outcomes, treatment guarantees, staff credentials, opening hours, pricing, testimonials or insurance details without clinic approval. Future CMS should support draft → review → publish, localized content, media alt text, SEO fields, revision history and role permissions.

## 11. Accessibility and quality gates

- Semantic landmarks and heading hierarchy.
- Skip link, descriptive image alt text, labelled navigation and button state.
- Visible keyboard focus must be added/verified in the next accessibility QA pass.
- Mobile navigation supports Escape and exposes `aria-expanded`.
- Reduced motion is respected.
- Required production target: WCAG 2.2 AA review, keyboard-only test, screen-reader smoke test, contrast audit, responsive tests and Playwright E2E.
- Current prototype has not yet been certified WCAG compliant.

## 12. Implementation boundary

This release is a static frontend prototype using HTML, CSS and vanilla JavaScript. It does not include a production React/Next.js application, API, CMS, authentication, analytics, booking engine, patient data, database or server-side localization. Do not represent browser-local language preference as patient data. A future framework migration must preserve this design system and content model.
