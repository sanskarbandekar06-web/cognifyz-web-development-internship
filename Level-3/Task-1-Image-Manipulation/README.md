# Cognifyz Technologies Web Development Internship
## Level 3 — Task 1: Image Manipulation (Gallery & Slideshow Lab)

### 1. Overview
This project fulfills **Level 3 — Task 1: Image Manipulation** of the Cognifyz Technologies Web Development Internship. Built in exact alignment with the approved **Google Stitch** visual design (`stitch_level_3_task_1_image_manipulation`), this interactive laboratory demonstrates how to transform static web assets into responsive, dynamic user experiences through DOM event delegation, dynamic style mutations, and asynchronous interval timing loops.

---

### 2. Core Implemented Features

#### A. Interactive Image Gallery (`#gallery`)
- **Featured Projection Viewport**: High-resolution showcase canvas (`#featured-image`) displaying the active photograph with responsive aspect ratio, dark scrim backdrop, and "Live Display" status badge.
- **Dynamic Selection Engine**:
  - Clicking any of the 6 thumbnails immediately updates the featured image `src`, `alt`, caption (`#featured-caption`), and dimension metadata (`#featured-dim`).
  - Smooth fade-in/fade-out visual feedback (`opacity` transition) during image projection switches.
  - Active thumbnail is indicated by a primary blue border, active ring highlight (`ring-2 ring-primary/20`), bold label, and visible "Active" pill badge (`.thumb-badge`).
  - Full keyboard accessibility: thumbnails can be navigated and selected using `Enter` or `Space`.

#### B. Automatic Image Slideshow (`#slideshow`)
- **Autonomous Rotation Loop**: Rotates through all 6 photographs on an automated `window.setInterval()` timer running every **4.0 seconds** (`INTERVAL_TIME = 4000`).
- **Interactive Timer Indicator**:
  - Real-time status pill badge (`#slideshow-timer-badge`) displays `"Auto-advancing every 4.0s"` with a pulsating indicator (`#slideshow-state-icon`).
  - Dynamically switches to `"Paused (Hover / Active Interaction)"` when the user hovers or focuses on the slideshow container.
- **Hover & Focus Pause Control**:
  - Hovering (`mouseenter` / `mouseleave`) pauses and resumes the autonomous rotation loop.
  - Keyboard focus (`focusin` / `focusout`) also pauses and resumes the timer to ensure accessibility.
- **Manual Navigation Chevrons**:
  - Previous chevron (`#prev-slide-btn`) moves to `currentSlide - 1`.
  - Next chevron (`#next-slide-btn`) moves to `currentSlide + 1`.
- **Visual Pagination Dots**:
  - Six pagination dots (`#slideshow-dots button`) with animated expansion (`w-6` for active, `w-2.5` for inactive).
  - Clicking any dot jumps immediately to that slide.
- **Keyboard Arrow Navigation**:
  - Left Arrow (`ArrowLeft`) triggers previous slide.
  - Right Arrow (`ArrowRight`) triggers next slide.

#### C. Accessible Mobile Navigation Drawer
- Hamburger button (`#mobile-menu-btn`) toggles slide-out navigation drawer (`#mobile-nav-drawer`).
- Semi-transparent backdrop (`#mobile-nav-backdrop`) dims background.
- Drawer automatically dismisses when tapping backdrop, clicking a navigation link, or pressing `Escape`.

---

### 3. File & Directory Structure

```text
Level-3/Task-1-Image-Manipulation/
├── images/
│   ├── alpine-peaks.png         # High-resolution Alpine mountain peaks (1.9 MB)
│   ├── botanical-garden.png     # High-resolution botanical greenhouse (2.4 MB)
│   ├── city-architecture.png    # High-resolution modern city skyscraper (1.8 MB)
│   ├── coastal-cliffs.png       # High-resolution dramatic coastal cliffs (2.0 MB)
│   ├── emerald-lake.png         # High-resolution serene evergreen pine lake (1.7 MB)
│   └── milky-way.png            # High-resolution celestial starry nightscape (1.7 MB)
├── index.html                   # Semantic HTML5 document following approved Stitch layout
├── README.md                    # Project documentation, feature review & test instructions
├── script.js                    # Pure vanilla JS gallery switcher, slideshow loop, and mobile drawer
├── styles.css                   # Custom transitions, mobile navigation drawer & base styling
└── stitch_level_3_task_1_image_manipulation/  # Preserved original Google Stitch download archive
    └── stitch_level_3_task_1_image_manipulation/
        ├── image_manipulation_gallery_slideshow_lab/
        │   ├── code.html        # Original export HTML
        │   └── screen.png       # High-fidelity visual design snapshot
        └── web_foundations_lab/
            └── DESIGN.md        # Stitch design tokens and architectural guidelines
```

---

### 4. Technical Specifications & Image Asset Mapping

All remote Google CDN links were replaced with 100% local, high-resolution image assets:

| Index | Photograph Title | Local Asset Path | Dimensions | Category |
| :---: | :--- | :--- | :---: | :--- |
| `01` | Alpine Morning Peaks | `images/alpine-peaks.png` | 1920 × 1080 | Landscape |
| `02` | Serene Emerald Pine Lake | `images/emerald-lake.png` | 1920 × 1080 | Golden Hour |
| `03` | Coastal Cliffs | `images/coastal-cliffs.png` | 1920 × 1080 | Seascape |
| `04` | Glass Skyscraper | `images/city-architecture.png` | 1920 × 1080 | Architecture |
| `05` | Botanical Greenhouse | `images/botanical-garden.png` | 1920 × 1080 | Interior Flora |
| `06` | Milky Way Nightscape | `images/milky-way.png` | 1920 × 1080 | Astrophotography |

---

### 5. How to Open and Test Locally

#### Direct Browser Launch
Open PowerShell and launch the page directly:
```powershell
Start-Process "Level-3/Task-1-Image-Manipulation/index.html"
```

#### Interactive Verification Walkthrough
1. **Interactive Gallery Test**:
   - Click each of the 6 thumbnails in `#thumbnail-grid`.
   - Observe `#featured-image` seamlessly cross-fade to the clicked image.
   - Verify caption updates to display `(Selected: X of 6)`.
   - Verify active border, ring highlight, and "Active" badge move to the selected thumbnail.
2. **Automatic Slideshow Test**:
   - Scroll to `#slideshow`. Observe the slide advancing automatically every 4.0 seconds.
   - Verify `#slideshow-counter` updates (`Slide 1 of 6` &rarr; `Slide 2 of 6` &rarr; ...).
   - Hover your mouse over the slideshow box: verify timer badge changes to `"Paused (Hover / Active Interaction)"` and rotation stops.
   - Move mouse out: verify timer resumes.
3. **Manual Controls & Keyboard Test**:
   - Click the left (`#prev-slide-btn`) and right (`#next-slide-btn`) chevrons.
   - Click the pagination dots below the slideshow to jump directly to any slide.
   - Press the `Left Arrow` and `Right Arrow` keys on your keyboard to navigate slides.
4. **Mobile Navigation Test**:
   - Resize browser window to mobile width (`< 768px`).
   - Tap the hamburger menu button in the top right: drawer slides in with backdrop overlay.
   - Press `Escape` or tap the backdrop: drawer smoothly closes.
