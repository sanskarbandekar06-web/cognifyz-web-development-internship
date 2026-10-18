# Cognifyz Technologies Internship — Level 1, Task 1: HTML & CSS

## Project Overview
This project completes **Level 1 — Task 1: HTML and CSS** of the Cognifyz Technologies Web Development Internship, faithfully implementing the **approved Google Stitch visual design**.

---

## Approved Visual Reference Architecture

The interface reproduces the approved design with exact layout, color palette, typography, hierarchy, and component structure:

1. **Compact Header**:
   - Brand indicator with blue dot and `Web Foundations` title.
   - Exactly three navigation links: `Overview`, `Core Concepts`, and `Stay Updated`.
   - Circular student profile avatar icon.

2. **Two-Column Hero Section**:
   - Project architecture badge: `Internship Project • Level 1, Task 1` and `HTML5 & CSS3 Architecture`.
   - Clear `<h1>` heading: `Modern Web Development Fundamentals`.
   - Informative paragraph covering HTML skeleton, CSS visual layer, and responsive layouts.
   - Primary action: `Explore Core Concepts ↓` (scrolls to `#core-concepts`).
   - Secondary action: `Developer Bulletin ✉` (scrolls to `#newsletter`).
   - Document checklist component with three verified items: `Semantic Tree`, `Modular CSS`, and `Mobile Viewport`.
   - Right column: High-resolution practical workspace photo showing code editor on laptop, study notebook, mug, and plant, with an informational caption.

3. **Core Concepts Section**:
   - `FOUNDATIONS` kicker label and section header.
   - Three educational cards:
     - **HTML Structure**: Semantic elements (`<header>`, `<main>`, `<section>`, `<article>`), document tree, accessibility.
     - **CSS Styling**: Presentation separation, typographic scale, box model, visual hierarchy.
     - **Responsive Design**: Fluid grids, percentage widths, media queries, mobile-first design.
   - Compliance Information Strip: `W3C Compliance & Clean Syntax` with `UTF-8`, `HTML5`, and `CSS Variables` badges.

4. **Stay Updated Form**:
   - Centered card with envelope icon badge.
   - Accessible `<label>` explicitly bound to `#subscriberEmail`.
   - Exactly one email input and one submit button (`Subscribe ⮞`).
   - Client-side validation demonstrating input validation without claiming a real backend service.

5. **Minimal Footer**:
   - Attribution: `Cognifyz Technologies Web Development Internship — Level 1, Task 1 | Built with HTML & CSS`.
   - `Level 1` and `Task 1` metadata pills.

---

## File Structure
```
Level-1/
└── Task-1-HTML-CSS/
    ├── index.html           # Semantic HTML5 document following approved Stitch structure
    ├── styles.css           # Clean CSS3 matching Stitch color palette, cards, and responsiveness
    ├── script.js            # Pure vanilla JavaScript for client-side form interaction
    ├── images/
    │   ├── workspace.jpg    # Approved workspace photo asset
    │   └── web-dev-hero.jpg # Secondary asset copy
    └── README.md            # Comprehensive project documentation & test instructions
```

---

## Verification & Quality Checks

- **JavaScript Syntax**: Checked via `node -c script.js` (exited code `0`, no errors).
- **Navigation Links**: Exactly 3 navigation links (`#overview`, `#core-concepts`, `#newsletter`) verified to match existing section IDs.
- **Form Fields**: Verified to contain **exactly 1 input** and **1 submit button**.
- **Local Assets**: Verified `images/workspace.jpg` exists locally (740+ KB).
- **No External Frameworks**: 100% pure semantic HTML5, plain CSS3, and vanilla JS.

---

## How to Open and Compare with Stitch Reference

1. Open File Explorer to:
   `c:\Users\sansk\Desktop\Cognifyz-Internship\Level-1\Task-1-HTML-CSS\`
2. Double-click `index.html` to open it directly in Google Chrome, Microsoft Edge, or Firefox.
3. Compare the opened page side-by-side with your approved Stitch screenshot:
   - Check the header brand, 3 navigation links, and profile circle.
   - Check the hero badge, typography, button colors, checklist container, and workspace photo.
   - Check the 3 white concept cards with light blue icons and bottom tag pills.
   - Check the W3C compliance strip with its 3 badges.
   - Check the Stay Updated card, input field, and button.
   - Check the responsive layout by resizing your browser window or using Chrome DevTools (`Ctrl + Shift + M`).
