# Cognifyz Technologies Internship — Level 2, Task 2: Responsive Web Design

## Project Overview
This project completes **Level 2 — Task 2: Responsive Design** of the Cognifyz Technologies Web Development Internship, reproducing the approved **Google Stitch desktop and mobile responsive design** using **100% pure semantic HTML5 and custom CSS3**.

In strict accordance with the task instructions:
- **Zero JavaScript**: Operates purely on native HTML5 and CSS3.
- **Zero Frameworks**: Built without Bootstrap, Bulma, Tailwind, or external layout libraries.
- **Accessible CSS-Only Hamburger Menu**: Implemented via an accessible HTML checkbox/label pattern (`:checked` disclosure) with 44px touch targets, tap-away backdrop overlay, keyboard focus indicators, and automatic drawer closing on link selection.

---

## Technical Architecture & Breakpoints

The design uses standard media queries corresponding directly to the curriculum demonstration tiers:

| Viewport Tier | CSS Media Query Range | Layout Behavior | Navigation Mode |
| :--- | :--- | :--- | :--- |
| **Mobile Tier** | `@media (max-width: 600px)` | 1 column stacked grid; 16px horizontal padding; optimized card spacing. | Accessible 44px hamburger button toggles vertical dropdown drawer with tap-away backdrop. |
| **Tablet Tier** | `@media (min-width: 601px) and (max-width: 900px)` | 2 balanced columns; 24px horizontal padding. | Condensed inline horizontal navigation row. |
| **Desktop Tier** | `@media (min-width: 901px)` | Full 3-column layout grid; 32px horizontal padding. | Persistent horizontal navigation with zero interaction delay. |

---

## Layout & Navigation Refinements

1. **Header & Navigation (Bug 2 Fix — Persistent Mobile Scroll)**:
   - Touch-friendly 44px &times; 44px tap target for the hamburger toggle.
   - Sticky header with `position: sticky; top: 0; z-index: 1000;` and `backdrop-filter: none;` on mobile ensures the header and menu remain firmly pinned at the top of the viewport when scrolling.
   - Compact dropdown drawer (`.nav-menu`) is positioned with `position: absolute; top: 100%;` directly attached to the bottom edge of the sticky header with `z-index: 1001`. It never disappears or detaches when scrolling down the page.
   - Semi-transparent backdrop overlay (`.nav-backdrop-overlay`) with `position: fixed; z-index: 999;` covers the page below the header, allowing dismissal by tapping outside.
   - Each link inside the drawer is wrapped in a `<label for="navToggleCheckbox">` so tapping a destination automatically navigates and collapses the drawer simultaneously without JavaScript.
2. **Desktop Navigation Demo Overlap (Bug 1 Fix)**:
   - In `#navigation-demo`, `.desktop-sim` now uses `flex-wrap: wrap; gap: 0.65rem 0.85rem; min-width: 0;`.
   - `.sim-brand` is protected with `flex-shrink: 0;`, preventing the "Web Foundations" brand mark from shrinking or overlapping the "Overview" navigation link.
   - `.sim-desktop-links` uses `flex-wrap: wrap; gap: 0.45rem 0.75rem; min-width: 0;` ensuring each link remains distinct and wraps gracefully on narrower widths.
3. **Horizontal Overflow Prevention & Sticky Preservation**:
   - `html` and `body` use `overflow-x: clip;` and `max-width: 100%`. Unlike `overflow-x: hidden`, `overflow-x: clip` prevents horizontal page scroll without breaking `position: sticky`.
   - Simulation boxes and code blocks wrap flex items and code snippets gracefully with `overflow-x: auto` to prevent forcing horizontal scroll on 390px/480px viewports.
4. **Card & Spacing Calibration**:
   - Clean 16px side padding on mobile prevents cards from touching screen edges.
   - Compact vertical section padding (1.75rem) removes excessive empty space.
   - All 6 principle cards, 3 breakpoint target cards, and navigation demonstration panels stack naturally in 1 column on mobile.

---

## Page Components & Sections

1. **Header & Navigation**:
   - `[WF] Web Foundations` brand mark with `L2 • T2` task pill.
   - Four meaningful in-page navigation links: `Overview`, `Responsive Layout`, `Navigation Demo`, and `Breakpoints`.
   - CSS-only hamburger toggle for screens &le; 600px.
2. **Overview Section (`#overview`)**:
   - `One Page, Every Screen.` headline with curriculum explanation.
   - `ACTIVE BREAKPOINT TARGETS`: Mobile (&le; 600px), Tablet (601px&ndash;900px), and Desktop (&gt; 900px) target cards.
3. **Responsive Layout Demonstration (`#responsive-layout`)**:
   - Six educational cards:
     1. `Fluid Layouts` (`width: 100%`)
     2. `Media Queries` (`@media`)
     3. `Flexible Images` (`max-width: 100%`)
     4. `Responsive Typography` (`clamp(1rem, ...)`)
     5. `Grid and Flexbox` (`display: grid`)
     6. `Mobile-First Design` (`min-width logic`)
   - CSS Grid dynamically adjusts: 3 columns (desktop) &rarr; 2 columns (tablet) &rarr; 1 column (mobile).
4. **Responsive Navigation Demonstration (`#navigation-demo`)**:
   - Side-by-side architectural visualization comparing the Desktop State (&gt; 900px) and Mobile State (&le; 600px).
5. **Responsive Rules & Breakpoints (`#breakpoints`)**:
   - Code cards documenting exact `@media` query syntax for Mobile, Tablet, and Desktop tiers.
   - Academic note highlighting content-driven breakpoint design principles.
6. **Footer**:
   - `Cognifyz Technologies Web Development Internship — Level 2, Task 2`.

---

## Directory Structure
```
Level-2/
└── Task-2-Responsive-Design/
    ├── index.html    # Pure semantic HTML5 markup with CSS-only hamburger checkbox mechanism
    ├── styles.css    # Custom CSS3 design tokens, fluid layouts & media query breakpoints
    └── README.md     # Task documentation, architecture overview & responsive testing guide
```

---

## How to Open and Test the Webpage

### 1. Open the Webpage
1. In Windows File Explorer, navigate to:
   `c:\Users\sansk\Desktop\Cognifyz-Internship\Level-2\Task-2-Responsive-Design\`
2. Double-click `index.html` to open it in Google Chrome, Microsoft Edge, or Mozilla Firefox.

### 2. How to Test the CSS-Only Hamburger Menu on Mobile
1. In your browser, press `F12` to open Developer Tools.
2. Press `Ctrl + Shift + M` to toggle Device Emulation.
3. Select a mobile device (such as iPhone 12/13/14 at `390px` or set width to `480px`).
4. Observe that the horizontal navigation links disappear and the hamburger icon button appears on the top right.
5. **Open Menu**: Tap the hamburger icon &rarr; bars morph into a clean `✕` and the vertical drawer smoothly slides down.
6. **Auto-Close on Selection**: Tap any navigation link (e.g. `Responsive Layout`) &rarr; page smoothly scrolls to that section and the drawer automatically closes!
7. **Tap-Away to Close**: Open the menu and tap anywhere outside on the dimmed backdrop &rarr; the drawer closes.
8. **Keyboard Access**: Press `Tab` to focus the hamburger button (notice the blue `:focus-visible` ring), then press `Space` or `Enter` to toggle.

### 3. How to Test the Three Viewport Ranges
- **Mobile (&le; 600px)**:
  - 1 column stacked grid for all 6 principle cards.
  - No horizontal page overflow (width is strictly 100%).
  - 16px horizontal container padding.
  - Hamburger menu active.
- **Tablet (601px &ndash; 900px)**:
  - 2 balanced columns for principle cards.
  - Condensed inline horizontal navigation bar.
  - 24px horizontal container padding.
- **Desktop (&ge; 901px)**:
  - Full 3-column content grid.
  - Side-by-side navigation demo panels.
  - Full horizontal header navigation with generous spacing.
  - 32px horizontal container padding.
