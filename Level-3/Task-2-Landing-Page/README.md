# Cognifyz Technologies Web Development Internship
## Level 3 — Task 2: Internship Landing Page

### 1. Overview
This project implements the official **Cognifyz Web Development Internship Landing Page** for **Level 3 — Task 2**. The implementation is built using the approved **Google Stitch** design (`stitch_cognifyz_level_3_task_2_internship_landing_page`) as the visual and structural source of truth.

The landing page provides prospective applicants with complete information regarding the internship program, curriculum, real-world mentorship benefits, qualification requirements, skill checklist, and application instructions.

---

### 2. Mandatory Task Requirements & Implementation

| Requirement | Implementation Detail | Status |
| :--- | :--- | :---: |
| **Exact Headline** | `<h1>Web Developer Internship Opportunities at Cognifyz Technologies</h1>` | Verified |
| **Program Introduction & Duration** | Introduction to hands-on internship with configurable duration placeholder `[Internship Duration]` (e.g. 1 Month / 4 Weeks / 8 Weeks) | Verified |
| **Core Benefits & Mentorship** | 4-card benefits grid covering real-world client projects, 1-on-1 industry mentorship, practical skill acquisition, and portfolio-ready work | Verified |
| **Qualifications & Desired Skills** | Detailed eligibility criteria + interactive rubric checklist with live progress counter (`0 of 5 checked`) | Verified |
| **Technologies Covered** | Badges for HTML5, CSS3, JavaScript, Bootstrap, Responsive Web Design, Git & GitHub, Tailwind CSS, REST APIs | Verified |
| **Word-Splitting Prevention** | Custom CSS `.tech-badge { white-space: nowrap; flex-shrink: 0; }` preventing awkward mid-word breaks on all viewports | Verified |
| **Call to Action (CTA)** | Prominent "Apply for Internship" and "Explore Curriculum" buttons triggering accessible non-blocking status confirmation | Verified |
| **Configurable Information** | Clear placeholders (`[Internship Duration]`, `[Official Email Address]`, `[Official Contact Form / URL]`, `[Official Office Address / Location]`) without fictitious claims | Verified |
| **Footer Spacing & Brand Info** | Distinct `.footer-brand-container` and `.footer-description` preventing text overlapping with inquiry cards or copyright rows | Verified |
| **Mobile Navigation** | Working slide-out hamburger drawer with darkened backdrop, keyboard escape handler, and smooth scrolling to sections | Verified |
| **Zero Remote Image Dependencies** | Remote CDN image URLs replaced with supplied original `images/cognifyz-original.png` and `images/workspace.jpg` | Verified |
| **Preserved Stitch Source** | Original download preserved unaltered in `stitch_cognifyz_level_3_task_2_internship_landing_page/` | Verified |

---

### 3. File & Directory Structure

```text
Level-3/Task-2-Landing-Page/
├── images/
│   ├── cognifyz-original.png       # Original official Cognifyz logo supplied for the project
│   └── workspace.jpg               # High-resolution local developer workspace photograph
├── index.html                      # Semantic HTML5 document with accessible landmarks & Stitch structure
├── README.md                       # Documentation, architecture, and validation guide
├── script.js                       # Vanilla JavaScript for mobile drawer, checklist, and CTA toast
├── styles.css                      # Custom CSS layer (design tokens, badge nowrap, drawer, footer spacing)
└── stitch_cognifyz_level_3_task_2_internship_landing_page/  # Preserved original Google Stitch download
    ├── DESIGN.md                   # Visual design guide and tokens from Stitch
    ├── code.html                   # Original export HTML
    └── screen.png                  # Approved high-fidelity visual design snapshot
```

---

### 4. Interactive Components & JavaScript Architecture

1. **Mobile Navigation Drawer (`script.js`)**:
   - Toggled via `#mobile-menu-btn` with `aria-expanded` and `aria-controls="mobile-drawer"`.
   - Accessible backdrop (`#mobile-backdrop`) dims the background.
   - Automatically closes when an internal navigation link is selected or when the user presses `Escape`.
   - Smooth anchor scrolling to `#overview`, `#benefits`, `#curriculum`, `#qualifications`, `#tech-stack`, and `#contact`.

2. **Interactive Rubric & Qualification Checklist (`script.js`)**:
   - Live checklist counter (`#check-counter`) updates in real time as applicants toggle eligibility checkboxes (`0 of 5 checked` → `5 of 5 checked`).
   - Visual completion indicator (`#rubric-completion-pill`) changes state when all five requirements are met.

3. **Application CTA Handler (`script.js`)**:
   - "Apply for Internship" buttons call `handleApplicationTrigger()`.
   - Displays a floating confirmation banner (`#application-confirmation`) advising applicants how to submit their portfolio via the designated application portal placeholder.
   - Prevents empty form submissions or broken page reloads.

4. **Typography & Layout Safeguards (`styles.css`)**:
   - Badges in `#tech-stack` use `.tech-badge` with `white-space: nowrap;` so multi-word labels like "Responsive Web Design" or "Git & GitHub" remain intact on narrow mobile viewports.
   - `.footer-brand-container` and `.footer-description` maintain explicit margins (`margin-bottom: 1.5rem`, `line-height: 1.625`) to avoid text overlap on all screen widths.

---

### 5. Configurable Placeholders Reference

To customize this landing page for official Cognifyz internship batches, edit the following placeholder tokens in `index.html`:

| Placeholder Token | Location in `index.html` | Recommended Replacement Value |
| :--- | :--- | :--- |
| `[Internship Duration]` | Hero banner & Program Overview | `1 Month (Flexible / Self-Paced)` or `4 Weeks` |
| `[Official Application Portal / Link]` | CTA buttons (`href="#"`) | Official Cognifyz Google Form or Internship Portal URL |
| `[Official Email Address]` | Footer & Contact card | `internships@cognifyz.com` or official HR email |
| `[Official Contact Form / URL]` | Contact inquiry link | Official support or query submission page |
| `[Official Office Address / Location]` | Footer location section | Cognifyz corporate office address or "Virtual / Remote" |

---

### 6. Running and Testing Locally

1. Open `Level-3/Task-2-Landing-Page/index.html` directly in any modern browser (Chrome, Firefox, Safari, Edge):
   ```powershell
   Start-Process "Level-3/Task-2-Landing-Page/index.html"
   ```
2. Or serve via any local HTTP server:
   ```powershell
   npx serve Level-3/Task-2-Landing-Page
   ```
3. Test viewports:
   - **Desktop (≥ 1024px)**: Full multi-column benefits grid, side-by-side hero workspace image, horizontal navigation bar.
   - **Tablet (768px – 1023px)**: 2-column card layouts, condensed navigation, responsive hero banner.
   - **Mobile (< 768px)**: Single-column stacked layout, hamburger menu icon with slide-out drawer, touch-friendly CTA buttons, nowrap technology chips.
