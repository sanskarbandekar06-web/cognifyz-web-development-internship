---
name: Cognifyz Web Internship Portal
colors:
  surface: '#f8f9ff'
  surface-dim: '#cbdbf5'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e5eeff'
  surface-container-high: '#dce9ff'
  surface-container-highest: '#d3e4fe'
  on-surface: '#0b1c30'
  on-surface-variant: '#434655'
  inverse-surface: '#213145'
  inverse-on-surface: '#eaf1ff'
  outline: '#747686'
  outline-variant: '#c4c5d7'
  surface-tint: '#2151da'
  primary: '#0037b0'
  on-primary: '#ffffff'
  primary-container: '#1d4ed8'
  on-primary-container: '#cad3ff'
  inverse-primary: '#b7c4ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#003ca3'
  on-tertiary: '#ffffff'
  tertiary-container: '#0051d6'
  on-tertiary-container: '#c9d4ff'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dce1ff'
  primary-fixed-dim: '#b7c4ff'
  on-primary-fixed: '#001551'
  on-primary-fixed-variant: '#0039b5'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#dbe1ff'
  tertiary-fixed-dim: '#b4c5ff'
  on-tertiary-fixed: '#00174b'
  on-tertiary-fixed-variant: '#003ea8'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  display:
    fontFamily: Plus Jakarta Sans
    fontSize: 3.5rem
    fontWeight: '800'
    lineHeight: 4rem
    letterSpacing: -0.03em
  display-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.25rem
    fontWeight: '800'
    lineHeight: 2.75rem
    letterSpacing: -0.025em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 2.25rem
    fontWeight: '700'
    lineHeight: 2.75rem
    letterSpacing: -0.025em
  headline-lg-mobile:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.75rem
    fontWeight: '700'
    lineHeight: 2.25rem
    letterSpacing: -0.02em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.5rem
    fontWeight: '600'
    lineHeight: 2rem
    letterSpacing: -0.02em
  headline-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: 1.75rem
    letterSpacing: -0.015em
  body-lg:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: '400'
    lineHeight: 1.75rem
    letterSpacing: -0.01em
  body-md:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.5rem
    letterSpacing: -0.005em
  body-sm:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.25rem
    letterSpacing: 0em
  label-code:
    fontFamily: JetBrains Mono
    fontSize: 0.8125rem
    fontWeight: '500'
    lineHeight: 1.125rem
    letterSpacing: 0em
  label-caps:
    fontFamily: Plus Jakarta Sans
    fontSize: 0.75rem
    fontWeight: '700'
    lineHeight: 1rem
    letterSpacing: 0.06em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.5rem
  gutter-mobile: 1rem
  margin: 3rem
  margin-mobile: 1.25rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system projects precision, forward-looking technical competence, and editorial clarity. Built for the recruitment and onboarding experience of aspiring web developers, it conveys structural rigor without feeling bureaucratic. The tone is authoritative, aspirational, and developer-first.

The visual aesthetic synthesizes **Modern Corporate** with **Technical Editorial** restraint:
- **Clean Architectural Canvases:** Grounded in layered off-whites and cool slates, eschewing visual clutter to center educational tracks, code challenges, and assessment metrics.
- **Editorial Typography:** High-contrast typographic scale paired with systematic tabular alignments, creating a disciplined rhythm reminiscent of high-end developer documentation and modern engineering journals.
- **Controlled Modernity:** Crisp borders and subtle ambient drops eliminate visual weight, encouraging an emotional response of clarity, credibility, and focus.

## Colors

The palette leverages a technical blue focal point balanced against an exacting spectrum of slate neutrals, tailored for high-contrast accessibility (WCAG AAA for text, AA for visual affordances).

### Color Mapping
- **Primary Accent (`#1D4ED8`):** Deep Royal Blue. Reserved for primary calls to action, active navigation states, key step indicators, and high-priority interactions.
- **Tertiary Accent (`#2563EB`):** Electric Royal. Used for interactive hover states, progressive focus rings, and code syntax highlights.
- **Secondary / Headings (`#0F172A`):** Deep Slate Ink. Applied to all headlines, primary titles, critical labels, and dark container accents.
- **Body & Secondary Copy (`#334155` / `#64748B`):** Charcoal Slate and Muted Slate. Used for continuous prose, metadata, and placeholder text.
- **Surfaces (`#FFFFFF` and `#F8FAFC`):** Pure White for elevated card surfaces; Soft Off-White/Slate-50 for overall canvas foundations and alternating table rows.
- **Borders & Dividers (`#E2E8F0`):** Subtle Cool Slate for delicate outlines, section dividers, and table grids.

## Typography

The typographic hierarchy pairs the structured geometry of **Plus Jakarta Sans** for headers with the high-legibility utilitarian rhythm of **Inter** for long-form content and data display. **JetBrains Mono** reinforces the engineering and development curriculum through technical tags, timestamps, API signatures, and code snippets.

### Rules of Usage
- **Display & Large Headlines:** Set with tight tracking (`-0.025em` to `-0.03em`) to anchor landing views and stage transitions.
- **Section Kickers & Badges:** Utilize `label-caps` in uppercase, colored in `#1D4ED8` or `#64748B` to introduce structural groupings.
- **Numerical & Code Snippets:** Technical identifiers, milestone markers, task outputs, and git references must default to `label-code` for immediate semantic recognition.

## Layout & Spacing

The design system utilizes a structured 12-column grid anchored by a maximum desktop container width of `1280px`. The spacing rhythm is based on a strict 4px/8px proportional scale, promoting vertical cadence and spatial order.

### Grid & Breakpoints
- **Desktop (1024px+):** 12 columns, `1.5rem` (`24px`) gutters, `3rem` (`48px`) outer margins.
- **Tablet (768px - 1023px):** 8 columns, `1.5rem` (`24px`) gutters, `2rem` (`32px`) outer margins.
- **Mobile (< 768px):** 4 columns, `1rem` (`16px`) gutters, `1.25rem` (`20px`) outer margins.

### Flow & Alignment
- **Editorial Whitespace:** Generous vertical sections (`space-xl` to multiple factors of `space-xl`) separate high-level modules (e.g., Curriculum Stages, Application Gates).
- **Dense Data Blocks:** Dashboard metrics, submission logs, and module rubrics compress down to `space-sm` and `space-md` gaps for enhanced scanability.

## Elevation & Depth

Visual hierarchy is constructed primarily through crisp low-contrast containment and delicate, diffused ambient shadows rather than heavy layering.

### Depth Tiers
- **Surface Level 0 (Base Canvas):** `#F8FAFC`. The foundational backdrop for the portal application.
- **Surface Level 1 (Card / Container Layer):** `#FFFFFF` paired with a sharp 1px border (`#E2E8F0`). Flat elevation by default; clean boundary definitions ensure separation without visual mud.
- **Elevation - Ambient Low (Resting Interactive):** 
  `box-shadow: 0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.03);`
  Applied to cards, interactive modules, and input elements.
- **Elevation - Ambient Medium (Hover / Active Overlay):** 
  `box-shadow: 0 10px 15px -3px rgba(15, 23, 42, 0.06), 0 4px 6px -4px rgba(15, 23, 42, 0.04);`
  Applied to elevated application cards, tooltips, and floating navigation bars.
- **Elevation - High (Modals / Drawers):** 
  `box-shadow: 0 20px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04);`
  Used exclusively for modal dialogue boxes, submission reviewers, and critical prompt overlays.

## Shapes

The system adopts a crisp, modern aesthetic characterized by subtle, soft rounding (Level 1). Overly pill-shaped or bubble forms are avoided in favor of architectural, disciplined edges that reflect professional software craftsmanship.

### Radius Tokens
- **Standard (`0.25rem` / `4px`):** Checkboxes, small inline tags, code chips, and technical inputs.
- **Medium / Container (`0.375rem` - `0.5rem` / `6px` - `8px`):** Primary action buttons, standard cards, assessment panels, code editors, and dropdown menus.
- **Nested (`0.25rem` inside `0.5rem` containers):** Internal list items, sub-modules, and track stages to maintain uniform padding balance.

## Components

### Buttons
- **Primary:** Solid `#1D4ED8` background, `#FFFFFF` text, `0.375rem` border radius, font `Plus Jakarta Sans` semi-bold (600). Hover state deepens to `#2563EB` with an ambient glow shadow. Focus: `2px` offset ring in `#2563EB`.
- **Secondary / Outlined:** `#FFFFFF` background, `1px solid #E2E8F0` border, `#0F172A` text. Hover state shifts surface to `#F8FAFC` and border to `#CBD5E1`.
- **Ghost:** Transparent background, `#334155` text. Hover state adopts `#F1F5F9`.

### Form Fields & Inputs
- **Base Style:** Background `#FFFFFF`, border `1px solid #E2E8F0`, padding `0.625rem 0.875rem`, text `#0F172A`, placeholder `#94A3B8`.
- **Focus State:** Border shifts to `#1D4ED8` with a `3px` focus ring in `rgba(29, 78, 216, 0.12)`.
- **Labels:** Set in `body-sm` font weight 500, color `#334155`, positioned `0.375rem` above field.

### Selection Controls (Checkboxes & Radios)
- **Checkbox:** `16px x 16px`, `0.25rem` radius, `1px solid #CBD5E1`. Checked state: background `#1D4ED8`, border `#1D4ED8`, crisp white check icon.
- **Radio:** `16px x 16px`, full circular geometry, centered dot indicator (`6px`) on checked state.

### Chips & Status Badges
- **Editorial Badges:** Small caps label typography, padding `0.25rem 0.625rem`, border radius `0.25rem`.
- **Technical Status (e.g., "Accepted", "Under Review", "Task Pending"):**
  - *Active / Info:* `#EFF6FF` background, `#1D4ED8` text, `1px solid #DBEAFE`.
  - *Success:* `#F0FDF4` background, `#15803D` text, `1px solid #DCFCE7`.
  - *Pending:* `#F8FAFC` background, `#475569` text, `1px solid #E2E8F0`.

### Cards & Curriculum Modules
- **Container Structure:** Crisp `#FFFFFF` surface enclosed by `1px solid #E2E8F0` with `space-lg` internal padding. 
- **Header Structure:** Border-bottom `1px solid #F1F5F9` separating meta tags, module index (e.g., `MODULE 01`), and heading from detail list.
- **Hover Interactions:** On interactive cards, a subtle vertical translation (`-2px`) combined with Elevation Ambient Medium and border color shift to `#CBD5E1`.

### Code Blocks & Assessment Submission Panel
- Dedicated recruitment component: dark technical accent block using `#0F172A` background, contrasting syntax styling, embedded with `JetBrains Mono` at `label-code` size, and a secondary action bar to copy terminal/git commands.