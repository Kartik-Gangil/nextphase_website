---
name: Azure Onyx
colors:
  surface: '#0e1419'
  surface-dim: '#0e1419'
  surface-bright: '#343a3f'
  surface-container-lowest: '#090f13'
  surface-container-low: '#161c21'
  surface-container: '#1a2025'
  surface-container-high: '#252b30'
  surface-container-highest: '#30353b'
  on-surface: '#dee3ea'
  on-surface-variant: '#c1c6d4'
  inverse-surface: '#dee3ea'
  inverse-on-surface: '#2b3136'
  outline: '#8b919e'
  outline-variant: '#414752'
  surface-tint: '#a8c8ff'
  primary: '#a8c8ff'
  on-primary: '#003062'
  primary-container: '#0a66c2'
  on-primary-container: '#dbe6ff'
  inverse-primary: '#005eb5'
  secondary: '#bec7d6'
  on-secondary: '#28313d'
  secondary-container: '#3e4754'
  on-secondary-container: '#adb6c4'
  tertiary: '#3cd7ff'
  on-tertiary: '#003642'
  tertiary-container: '#007088'
  on-tertiary-container: '#bcedff'
  error: '#ffb4ab'
  on-error: '#690005'
  error-container: '#93000a'
  on-error-container: '#ffdad6'
  primary-fixed: '#d6e3ff'
  primary-fixed-dim: '#a8c8ff'
  on-primary-fixed: '#001b3d'
  on-primary-fixed-variant: '#00468a'
  secondary-fixed: '#dae3f2'
  secondary-fixed-dim: '#bec7d6'
  on-secondary-fixed: '#131c27'
  on-secondary-fixed-variant: '#3e4754'
  tertiary-fixed: '#b4ebff'
  tertiary-fixed-dim: '#3cd7ff'
  on-tertiary-fixed: '#001f27'
  on-tertiary-fixed-variant: '#004e5f'
  background: '#0e1419'
  on-background: '#dee3ea'
  surface-variant: '#30353b'
typography:
  display-lg:
    fontFamily: Hanken Grotesk
    fontSize: 64px
    fontWeight: '700'
    lineHeight: 72px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Hanken Grotesk
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  headline-md:
    fontFamily: Hanken Grotesk
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  body-lg:
    fontFamily: Hanken Grotesk
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  body-md:
    fontFamily: Hanken Grotesk
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-md:
    fontFamily: Hanken Grotesk
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 120px
---

## Brand & Style

This design system is built for premium enterprise solutions that demand a sense of authority, technological sophistication, and precision. It leverages a **Corporate Modern** aesthetic fused with subtle **Glassmorphism** to create a deep, immersive environment.

The brand personality is "Expertly Visionary"—it is focused on growth, data-driven results, and professional reliability. The UI evokes a sense of calm confidence through a dark-mode-first approach, using high-contrast typography and vibrant "electric" accents to guide the eye toward conversion points. Visual interest is maintained through the use of directional light gradients and semi-transparent surface overlays that suggest depth without sacrificing the "flat" professional clarity required for SaaS and Fintech sectors.

## Colors

The palette is rooted in a deep, multi-layered dark mode. 

- **Primary (#0a66c2):** A vibrant, high-energy blue used strictly for primary actions, critical brand elements, and focus states.
- **Secondary (#1a232e):** A charcoal-navy used for container surfaces and card backgrounds to provide separation from the base.
- **Tertiary (#00d4ff):** An "Electric Cyan" used sparingly for highlights, data visualization, or gradient stops to imply technological advancement.
- **Neutral (#03070b):** An "Onyx Black" serving as the foundational background color to maximize contrast with text.

**Functional Tones:**
- **Success:** Emerald Green (#10b981) for growth indicators.
- **Text Primary:** Pure White (#ffffff) for maximum readability.
- **Text Secondary:** Slate Gray (#94a3b8) for de-emphasized metadata.

## Typography

This design system utilizes **Hanken Grotesk** across all roles to maintain a unified, clean, and engineered feel. 

Headlines use heavy weights (600-700) with slight negative letter spacing to create a compact, impactful presence. For the "Hero" sections, a "Display" style is utilized to command attention. Body text is optimized for readability against dark backgrounds, using a slightly increased line height to prevent "bleeding" of white text on dark surfaces. Labels and overlines utilize uppercase tracking to create a clear hierarchy between section headers and supporting content.

## Layout & Spacing

The layout follows a **Fluid Grid** model with a strictly enforced 8px spatial rhythm. 

- **Grid:** A 12-column system for desktop, 8-column for tablet, and 4-column for mobile.
- **Sectioning:** Generous vertical spacing (section-gap) is required to maintain the premium, "uncluttered" feel of the enterprise experience.
- **Alignment:** Content should predominantly be left-aligned to mirror the professional, logical flow of information.
- **Responsive Behavior:** On mobile, margins tighten to 16px, and multi-column card layouts stack vertically. Complex data tables should transition to a card-based summary or horizontal scroll.

## Elevation & Depth

Visual hierarchy is established through **Tonal Layers** and **Subtle Blurs** rather than traditional heavy shadows.

- **Base Level:** The deep neutral background (#03070b).
- **Surface Level:** Elevated cards and containers use #1a232e with a 1px solid stroke (opacity 10%) to define edges.
- **Glassmorphism:** Navigation bars and modal overlays use a 20px backdrop blur with a 40% opacity fill of the secondary color.
- **Interaction Depth:** Hover states on interactive elements should trigger a subtle glow effect using a low-opacity primary blue (#0a66c2) shadow with a wide spread (20-40px).
- **Gradients:** Use linear gradients (e.g., from #0a66c2 to #00d4ff) to signify movement or progress in charts and primary buttons.

## Shapes

The shape language is **Soft** and disciplined. 

A consistent radius of 0.25rem (4px) is used for inputs and small components, while 0.5rem (8px) is reserved for cards and containers. This slight roundness softens the industrial feel of the charcoal palette while maintaining a professional, geometric structure. Icons should follow a "Line" style with a 2px stroke weight to match the clean edges of the typography.

## Components

### Buttons
- **Primary:** Solid #0a66c2 fill, white text, 8px radius. Includes a subtle right-arrow icon for "Proceed" actions.
- **Secondary:** Ghost style with a #ffffff stroke (20% opacity) and white text.
- **Tertiary/Link:** Text-only in primary blue with an underline on hover.

### Inputs
- **Fields:** Dark charcoal background (#111827), 1px border (#374151), and placeholder text in Slate Gray. On focus, the border transitions to Primary Blue with a 2px glow.

### Cards
- **Product/Service Cards:** #1a232e background, 8px radius. Features a top-aligned icon in Primary Blue and left-aligned Hanken Grotesk typography.
- **Content Cards:** Uses high-quality photography with a dark overlay to ensure text legibility.

### Indicators & Chips
- **Status Chips:** Small, pill-shaped with low-opacity backgrounds (e.g., 10% Green fill for "Success") and 100% opacity text.
- **Progress Bars:** Thin 4px tracks with a Primary-to-Tertiary blue gradient fill.