---
name: Web Foundations Lab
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
  outline: '#737686'
  outline-variant: '#c3c6d7'
  surface-tint: '#0053db'
  primary: '#004ac6'
  on-primary: '#ffffff'
  primary-container: '#2563eb'
  on-primary-container: '#eeefff'
  inverse-primary: '#b4c5ff'
  secondary: '#565e74'
  on-secondary: '#ffffff'
  secondary-container: '#dae2fd'
  on-secondary-container: '#5c647a'
  tertiary: '#006058'
  on-tertiary: '#ffffff'
  tertiary-container: '#007b71'
  on-tertiary-container: '#b3fff3'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#dbe1ff'
  primary-fixed-dim: '#b4c5ff'
  on-primary-fixed: '#00174b'
  on-primary-fixed-variant: '#003ea8'
  secondary-fixed: '#dae2fd'
  secondary-fixed-dim: '#bec6e0'
  on-secondary-fixed: '#131b2e'
  on-secondary-fixed-variant: '#3f465c'
  tertiary-fixed: '#89f5e7'
  tertiary-fixed-dim: '#6bd8cb'
  on-tertiary-fixed: '#00201d'
  on-tertiary-fixed-variant: '#005049'
  background: '#f8f9ff'
  on-background: '#0b1c30'
  surface-variant: '#d3e4fe'
typography:
  headline-xl:
    fontFamily: Inter
    fontSize: 36px
    fontWeight: '700'
    lineHeight: 44px
    letterSpacing: -0.025em
  headline-xl-mobile:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 22px
    fontWeight: '600'
    lineHeight: 30px
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 24px
    letterSpacing: 0em
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 26px
    letterSpacing: 0em
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 22px
    letterSpacing: 0em
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 18px
    letterSpacing: 0.01em
  label-md:
    fontFamily: JetBrains Mono
    fontSize: 13px
    fontWeight: '500'
    lineHeight: 18px
    letterSpacing: -0.01em
  label-sm:
    fontFamily: JetBrains Mono
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 16px
    letterSpacing: 0.02em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1.25rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 1.5rem
  margin-desktop: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2.5rem
---

## Brand & Style

The design system establishes an authentic, curriculum-focused educational lab interface for front-end web development students. It balances instructional clarity with direct visual focus on media rendering, inspection, and manipulation. The target audience comprises aspiring developers, lab mentors, and evaluators who require distraction-free navigation, accessible controls, and rigorous semantic structure.

The design movement is **Corporate / Modern** anchored in functional realism. It deliberately bypasses gratuitous glassmorphic blurs, artificial glow effects, and heavy skeuomorphic textures in favor of clean structural planes, crisp hairline borders, high-contrast typography, and purposeful royal blue interactions. The tone is deliberate, academic, and practical—emulating professional developer tooling and standards-compliant documentation interfaces.

## Colors

The palette is engineered for maximum contrast, eye comfort during extended coding sessions, and neutral color representation when displaying student photography and media assets.

- **Primary (`#2563EB`)**: Royal blue used for interactive highlights, primary actions, active state tabs, and key progress indicators. The interactive hover tone is firmly established at `#1D4ED8`, with active press at `#1E40AF`.
- **Secondary (`#0F172A`)**: Deep slate foundation delivering immediate typographic authority for headers, high-contrast dark accents, and active toolbar surfaces.
- **Tertiary (`#0D9488`)**: Balanced teal for status tags, success validations (e.g., successful image filter compilation or script load), and educational hint callouts.
- **Neutral Palette**: 
  - Canvas Base: `#F8FAFC` (Slate 50) creates subtle separation from viewport edges.
  - Surface White: `#FFFFFF` (Solid White) for cards, preview viewports, controls, and inspect panels.
  - Muted Borders: `#E2E8F0` (Slate 200) for clean mechanical separation without harsh contrast.
  - Subtle Borders & Rules: `#CBD5E1` (Slate 300) for active inputs and secondary dividers.
  - Body Slate: `#334155` (Slate 700) for prolonged reading comfort without pure black harshness.
  - Subdued Metadata: `#64748B` (Slate 500) for timestamps, file extensions, dimensions, and hotkey labels.

## Typography

The type system pairs **Inter** for core instructional reading, titles, and layout controls with **JetBrains Mono** for technical telemetry, image metadata (aspect ratios, pixel coordinates, CSS filter code strings), and lab checklist references.

- Use standard tabular figures (`tnum`) in JetBrains Mono for counters, image indexes (e.g., `01 / 12`), and dimension indicators to prevent horizontal jitter during transitions.
- Maintain a strict hierarchy where section headers utilize tight tracking (`-0.02em`) to ground the instructional layout.
- Body text keeps optimal readability at `14px` and `16px` using slate tones (`#334155`), ensuring eye fatigue is minimized when reviewing code tasks.

## Layout & Spacing

The layout is built on an adaptive multi-pane system tailored for interactive desktop exercises with responsive fallback for mobile inspections.

- **Desktop (1024px and above)**: A structured split-view or 12-column responsive grid with a `1200px` max-width container, centered on canvas. The primary stage (image canvas/lightbox/slideshow) takes 8 columns, while the control parameters, filter sliders, and instructional tasks occupy 4 columns.
- **Tablet (768px – 1023px)**: Transitions into a single column stacked layout with sticky navigation controls. Gutters scale down to `1.25rem` and margins to `1.5rem`.
- **Mobile (under 768px)**: Strict vertical stack with `1rem` margins. Controls tuck into an accordion or fixed bottom-drawer mechanism to preserve image visibility.

Component gaps, internal card paddings, and control groupings consistently adhere to the defined `space-*` scale:
- `space-xs` (4px): Button internal icon gaps, compact pill tag padding.
- `space-sm` (8px): Control input padding, slider gap groups, inline metadata.
- `space-md` (16px): Card internal padding, form row spacing, image thumbnail gaps.
- `space-lg` (24px): Card-to-card margin, header section separators.
- `space-xl` (40px): Major landmark module separation.

## Elevation & Depth

Visual hierarchy relies on **low-contrast outlines** paired with shallow, crisp micro-shadows rather than multi-layered ambient blurs. This keeps visual noise near zero, allowing real photography within the lab to take precedence.

- **Base Layer (Ground)**: Canvas background `#F8FAFC`, flat.
- **Card & Stage Layer**: Solid `#FFFFFF` enclosed by a 1px solid `#E2E8F0` border. Elevation is augmented by a subtle structural shadow: `0 1px 3px 0 rgba(15, 23, 42, 0.05), 0 1px 2px -1px rgba(15, 23, 42, 0.05)`.
- **Active / Hover State**: Retains 1px outline while transitioning the border color to `#CBD5E1` and expanding shadow to: `0 4px 6px -1px rgba(15, 23, 42, 0.07), 0 2px 4px -2px rgba(15, 23, 42, 0.05)`.
- **Modal / Lightbox Overlay**: Dark scrim `#0F172A` at `0.85` opacity with no backdrop blur filter to guarantee pure native rendering behavior and performance. The dialog surface uses a clean `#FFFFFF` ground with `0 20px 25px -5px rgba(15, 23, 42, 0.2)`.

## Shapes

The design uses a **Soft (1)** shape language based around an architectural `0.25rem` (4px) to `0.5rem` (8px) radius. This geometry reinforces precision, engineering discipline, and clean structural alignment.

- Standard buttons, inputs, filter sliders, and thumbnail frames utilize `0.375rem` (6px) rounded corners.
- Large content panels, slideshow viewports, and instructional modules utilize `0.5rem` (8px) corner radii.
- Pill badges and technical counters use full pill bounds (`9999px`) to create clear semantic differentiation from action targets and containers.

## Components

### Buttons
- **Primary**: Solid `#2563EB` background with `#FFFFFF` text, `0.375rem` radius, `0.5rem 1rem` padding, font weight 600. Focus outline: `2px solid #2563EB` with `2px` offset. Hover state shifts to `#1D4ED8`. Active state shifts to `#1E40AF`.
- **Secondary / Outline**: `#FFFFFF` background, `1px solid #E2E8F0` border, `#0F172A` text. Hover transitions background to `#F8FAFC` and border to `#CBD5E1`.
- **Icon / Control**: Used for slideshow triggers (next, prev, pause, fullscreen). Transparent or white surface, `1px solid #E2E8F0`, size `36x36px` or `40x40px`, centered flexbox.

### Chips & Badges
- **Status Badges**: Padding `2px 8px`, rounded `9999px`, font size `11px`, JetBrains Mono. Success tasks use `#F0FDF4` background with `#15803D` text and `#DCFCE7` border. Active tasks use `#EFF6FF` with `#1D4ED8` text and `#DBEAFE` border.

### Gallery Thumbnails
- Fixed aspect-ratio wrappers (`16:9` or `1:1`) with overflow hidden and a `1px solid #E2E8F0` border.
- Inactive state: subtle desaturation or `0.8` opacity on non-hovered thumbnails.
- Selected / Active state: `2px solid #2563EB` outline with zero gap, indicating the currently projected slideshow slide.

### Input Fields & Sliders (Image Manipulation Panel)
- **Text & Select**: `#FFFFFF` background, `1px solid #E2E8F0` border, `0.375rem` radius, typography `14px Inter`. Focus state introduces a clean `#2563EB` border and subtle focus box-shadow `0 0 0 3px rgba(37, 99, 235, 0.15)`.
- **Range Sliders (Brightness, Contrast, Blur, Sepia)**: 
  - Track: `4px` height, `#E2E8F0` solid fill, `2px` radius.
  - Thumb: `16px` diameter circle, `#FFFFFF` fill with `2px solid #2563EB` ring and a crisp `0 1px 2px rgba(0, 0, 0, 0.1)` drop shadow.

### Checkboxes & Radios
- Size `16x16px`, `0.25rem` radius for checkboxes, full circle for radios.
- Unchecked: `1px solid #CBD5E1` with `#FFFFFF` background.
- Checked: `#2563EB` fill featuring a crisp `#FFFFFF` check glyph or inner dot.

### Lightbox Modal & Lab Cards
- **Lab Cards**: White container, `1px solid #E2E8F0`, containing an explicit header section divided by a horizontal 1px rule, separating task objectives from the working viewer.
- **Slideshow Viewport**: Neutral dark or solid neutral frame background (`#020617` or `#0F172A`) for high color fidelity of manipulated images, complete with an overlay control bar for play/pause, counter (`03 / 08`), and transition mode selector.