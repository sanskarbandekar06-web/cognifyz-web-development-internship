# Cognifyz Technologies Internship — Level 2, Task 1: Frontend Frameworks

## Project Overview
This project fulfills **Level 2 — Task 1: Frontend Frameworks** of the Cognifyz Technologies Web Development Internship, implementing real, production frontend frameworks (**Bulma CSS** and **Bootstrap 5**) to build responsive components following the approved **Google Stitch academic layout**.

---

## Technical Implementations

### 1. Bulma Responsive Card Component (`#bulma-cards`)
- **Framework**: Official Bulma CSS distribution loaded via jsDelivr CDN (`bulma@0.9.4`).
- **Educational Cards**:
  1. **Semantic HTML**: Structural compliance with `<header>`, `<article>`, and `<section>`.
  2. **Modular CSS**: Style isolation, typography scales, and component scoping.
  3. **Responsive Layouts**: Flexbox utilities and viewport calibration.
- **Bulma Classes Used**:
  - `columns`, `column`, `is-multiline`, `is-variable`, `is-3` for responsive layout arrangement.
  - `card`, `card-content`, `content` for modular component encapsulation.
  - `is-12-mobile`, `is-4-tablet`, `is-4-desktop` for breakpoint adaptation.

### 2. Bootstrap Responsive Grid System (`#bootstrap-grid`)
- **Framework**: Official Bootstrap 5 distribution loaded via jsDelivr CDN (`bootstrap@5.3.3`).
- **Educational Items**:
  1. `01` HTML Foundations
  2. `02` CSS Styling
  3. `03` JavaScript Basics
  4. `04` Responsive Design
  5. `05` UI Components
  6. `06` Accessibility
- **Bootstrap Classes & Breakpoints**:
  - `container-fluid`, `row`, `g-3` for flexbox grid layout.
  - `col-12` on mobile (`< 576px`) &rarr; 1 full-width column.
  - `col-sm-6` on tablets (`576px &ndash; 767px`) &rarr; 2 equal columns.
  - `col-md-4` on desktops (`&ge; 768px`) &rarr; 3 equal columns.
- **Dynamic Breakpoint Readout**: Script monitors viewport resizing in real-time, highlights active breakpoint pills (`XS`, `SM`, `MD`, `LG`), and updates column indicators.

### 3. Framework Comparison & Assessment Section (`#comparison`)
- Synthesizes the engineering trade-offs between Bulma (pure-CSS, flexbox-centric, lightweight) and Bootstrap (comprehensive 12-column grid engine and utility matrix).
- Includes an interactive **Validate** assessment action dialog verifying framework integration.

---

## Directory Structure
```
Level-2/
└── Task-1-Frontend-Frameworks/
    ├── index.html        # Semantic HTML5 document linking official Bulma and Bootstrap CDNs
    ├── styles.css        # Academic light theme design tokens, normalization & responsive styles
    ├── script.js         # Viewport breakpoint detection, nav syncing & assessment modal
    └── README.md         # Task documentation, architecture review & test instructions
```

---

## How to Open and Test the Webpage

### Direct Browser Opening
1. Navigate to:
   `c:\Users\sansk\Desktop\Cognifyz-Internship\Level-2\Task-1-Frontend-Frameworks\`
2. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

### Testing Responsive Breakpoints
1. Open Developer Tools (`F12` or right-click &rarr; **Inspect**).
2. Toggle Device Emulation (`Ctrl + Shift + M`).
3. Test viewports:
   - **Mobile (< 576px)**:
     - Notice the `XS` pill and `mobile-fluid` indicator.
     - Bulma cards stack in 1 column (`is-12-mobile`).
     - Bootstrap items stack in 1 column (`col-12`).
     - Mobile bottom navigation bar is visible with 3 tabs.
   - **Tablet (576px – 767px)**:
     - Notice the `SM` pill and `tablet-grid` indicator.
     - Bootstrap items adapt to 2 columns (`col-sm-6`).
   - **Desktop (≥ 768px)**:
     - Notice the `MD` / `LG` pill and `desktop-grid` / `wide-desktop` indicator.
     - Bulma cards display in 3 columns (`is-4-tablet is-4-desktop`).
     - Bootstrap items display in 3 columns (`col-md-4`).
     - Desktop top navigation is visible.
4. Click the **Validate** button in the Assessment banner to review verification results.
