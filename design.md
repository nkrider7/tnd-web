# Design System Inspired by Isa de Burgh

## 1. Visual Theme & Atmosphere

Inspired by the portfolio of Isa de Burgh (a CPG brand architect and creative director), this design system relies on high-end editorial minimalism. It rejects playful layouts in favor of the sophisticated, tactile feel of a luxury print magazine. The aesthetic is anchored by extreme typographic contrast, relying on a delicate, expressive serif paired with a sharp, modernist sans-serif. 

The color palette is strictly monochromatic, rooted in off-whites, stone grays, and deep charcoal blacks. This absence of color forces the photography, product packaging, and typography to carry the visual weight. 

Animations are cinematic, slow, and intentional. Elements reveal themselves through slow opacity fades, typography slides up from hidden overflow masks, and images feature subtle, continuous parallax or slow zooming on hover. The design feels like a curated gallery space.

**Key Characteristics:**
*   Absolute minimalism with a strict monochromatic palette (Off-white canvas, Deep Charcoal text).
*   Editorial typography: PP Editorial New (Serif) meets Founders Grotesk (Sans-serif).
*   Generous use of negative space.
*   Razor-thin lines and borders (1px solid neutral grays) used for structure.
*   Flat design: Zero drop shadows. Depth is created purely through scale, overlap, and scroll-triggered parallax.
*   Smooth, cinematic micro-animations (slow eases, text masking, image scaling).

## 2. Color Palette & Roles

### Primary
*   **Deep Charcoal / Pitch Black** (`#181818` or `#111111`): Primary text, massive display headings, solid button backgrounds, footer backgrounds. 
*   **Alabaster Canvas / Off-White** (`#F9F9F9`): The primary page background. It is slightly softer than pure white to mimic high-quality paper.
*   **Pure White** (`#FFFFFF`): Used sparingly for image container backgrounds.

### Neutral Scale
*   **Stone Gray** (`#8C8C8C`): Secondary text, captions, metadata, and muted navigational links.
*   **Silver / Structural Border** (`#E5E5E5`): Hairline dividers and subtle grid lines.

## 3. Typography Rules

### Font Families
*   **Primary / Display Serif**: `PP Editorial New` (Elegant, narrow, high-contrast serif).
*   **Secondary / UI Sans-Serif**: `Founders Grotesk` (Clean, geometric, unapologetically modern).

### Hierarchy

| Role | Font | Size | Weight | Line Height | Letter Spacing | Notes |
|------|------|------|--------|-------------|----------------|-------|
| Hero Display | PP Editorial New | 120px (7.5rem) | 400 | 0.95 | -0.02em | Often mixes Regular and *Italic* |
| Section Heading | PP Editorial New | 80px (5.00rem) | 400 | 1.00 | -0.01em | High contrast |
| Sub-heading | Founders Grotesk | 24px (1.50rem) | 500 | 1.30 | -0.01em | Sharp structural support |
| Body Large | Founders Grotesk | 20px (1.25rem) | 400 | 1.50 | normal | For mission statements |
| Body Standard | Founders Grotesk | 16px (1.00rem) | 400 | 1.60 | normal | Descriptions and body text |
| Button / Label | Founders Grotesk | 12px (0.75rem) | 600 | 1.00 | 0.05em | Uppercase |
| Metadata | Founders Grotesk | 14px (0.87rem) | 400 | 1.50 | normal | Stone Gray (#8c8c8c) color |

### Principles
*   **The Italic Flex**: Use `PP Editorial New Italic` for specific words in a massive heading to add rhythm.
*   **Structural Sans**: `Founders Grotesk` uppercase is used for all UI scaffolding.

## 4. Component Stylings

### Buttons

**Primary (Solid Brutalist)**
*   Background: `#181818`
*   Text: `#F9F9F9`
*   Padding: 16px 32px
*   Border Radius: 0px (sharp) or 100px (perfect pill).
*   Typography: Founders Grotesk, 12px, Uppercase.
*   Hover: Background subtly lightens to `#333333`.

**Ghost / Outline**
*   Background: Transparent
*   Text: `#181818`
*   Border: `1px solid #181818`
*   Padding: 16px 32px
*   Hover: Background fills with `#181818`, text turns to `#F9F9F9`.

### Cards & Images
*   **Zero Borders**: Project images do not have borders or padding.
*   **Image Hover**: On hover, the image scales up by 3-5% (`transform: scale(1.03)`) over a slow 1.2s cubic-bezier duration.
*   **Grayscale to Color**: Images may load in high-contrast black and white, transitioning to full color on hover.

### Navigation
*   Ultra-minimal top navigation.
*   Logo/Name on the left (Founders Grotesk, 16px, uppercase).
*   Menu links spread out symmetrically or hidden behind a minimal toggle.
*   Border bottom: `1px solid #E5E5E5`.

## 5. Layout Principles

### Spacing System & Whitespace
*   **Aggressive Whitespace**: Padding between sections is massive (120px to 200px). The canvas must feel empty to make the typography heavy.
*   Container width is typically constrained to max 1440px.

### Grid
*   **Editorial Asymmetry**: Elements do not always align to a standard 12-column center grid. 
*   **Overlapping**: Text blocks will frequently overlap the corners of large imagery.

## 6. Depth & Elevation

| Level | Treatment | Use |
|-------|-----------|-----|
| Level 0 (Canvas) | Flat `#F9F9F9` background | Entire site foundation |
| Level 1 (Structure)| `1px solid #E5E5E5` hairline borders | Separating sections |
| Level 2 (Overlap) | `z-index` stacking, absolute positioning | Text floating over images |

**Shadow Philosophy**: Absolutely none. Shadows denote digital interfaces. Depth is strictly implied through overlap, scale, and motion.

## 7. Do's and Don'ts

### Do
*   Do use `#F9F9F9` or `#181818` as the absolute background.
*   Do mix `PP Editorial New` (Serif) with `Founders Grotesk` (Sans).
*   Do use `PP Editorial New Italic` for emphasis in large headers.
*   Do use hairline borders (`1px solid #E5E5E5`) for structural grid lines.
*   Do make animations extremely slow and cinematic.

### Don't
*   Don't use primary colors or gradients anywhere. 
*   Don't use drop shadows, inset shadows, or glows.
*   Don't use playful or bouncy physics animations.
*   Don't use rounded corners on standard cards.

## 8. Responsive Behavior

### Typographic Scaling
*   Headings scale drastically using CSS `clamp()` for fluid typography.
*   A 120px desktop headline drops to 56px on mobile to prevent unbroken words from bleeding off-screen.

### Layout Shifts
*   The asymmetric editorial grids on desktop collapse into a standard, single-column stacked layout on mobile.
*   Hairline borders that created vertical columns on desktop become horizontal dividers on mobile.

## 9. Agent Prompt Guide

### Quick Reference
*   Background: Alabaster (`#F9F9F9`)
*   Text: Pitch Black (`#181818`)
*   Muted Text: Stone Gray (`#8C8C8C`)
*   Display Font: `PP Editorial New`
*   UI Font: `Founders Grotesk`

### Example Component Prompts
*   "Create an editorial hero section. Background #F9F9F9. Massive heading spanning the width using PP Editorial New at 120px, #181818 color, tight line-height. Use italic weight for the second word. Below it, a short description in Founders Grotesk 18px, color #8c8c8c. No buttons."
*   "Design a project card grid. 2 columns, asymmetric. Images have zero border radius and no shadows. On hover, the image scales up by 3% smoothly over 1.2s. Below the image, project title in PP Editorial New 32px, and category tag in Founders Grotesk 12px uppercase."
