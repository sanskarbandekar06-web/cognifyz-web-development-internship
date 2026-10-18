# Cognifyz Technologies Internship — Level 1, Task 2: JavaScript Fundamentals

## Project Overview
This laboratory project fulfills **Level 1 — Task 2: JavaScript** of the Cognifyz Technologies Web Development Internship, matching the **approved Google Stitch interactive academic lab design**.

---

## Implemented Features

### 1. Button Colour Interaction (`#color-panel`)
- **Interactive Element**: Button labelled **"Change My Colour"** (`#colorCycleBtn`).
- **Dynamic Palette**: Cycles through 5 distinct, high-contrast accessible colors:
  - Royal Blue (`#104ed8`)
  - Emerald Green (`#059669`)
  - Deep Violet (`#7c3aed`)
  - Crimson Red (`#dc2626`)
  - Amber Orange (`#d97706`)
- **State Readout**:
  - Dynamically updates active hex and color name readout (`#activeColorLabel`).
  - Swatch dots update active ring indicators.
  - Interactive terminal code snippet updates line 14 live to reflect current hex.

### 2. Time-Based Greeting (`#greeting-panel`)
- **Clock Engine**: Uses `new Date().getHours()` to evaluate local system time.
- **24-Hour Bracket Boundaries**:
  - **Morning** (`05:00 – 11:59`): "Good Morning, Intern!" with Sun icon.
  - **Afternoon** (`12:00 – 17:59`): "Good Afternoon, Intern!" with Sunset icon.
  - **Evening / Night** (`18:00 – 04:59`): "Good Evening, Intern!" with Crescent Moon icon.
- **Active Legend Highlighting**: Highlights the corresponding bracket card automatically.
- **Live & Simulation Testing**:
  - Automatically refreshes with the system clock every 10 seconds.
  - Interactive test preset buttons (`09:00`, `14:30`, `20:15`, and `Live`) allow instant boundary testing.

### 3. Addition Calculator & Type Casting (`#calculator`)
- **Input Operands**: Two distinct, clearly labelled number fields: `First Number (a)` and `Second Number (b)`.
- **Type Casting & Arithmetic**:
  - Uses `parseFloat()` for explicit numeric casting.
  - Prevents string concatenation gotcha (e.g., `"15" + "27"` yielding `"1527"`).
  - Handles integer and floating-point decimal additions.
- **Validation & Feedback**:
  - Detects empty fields, non-numeric values, or whitespace.
  - Displays clear error alerts and highlights invalid fields.
  - Output card dynamically switches between `TYPE: NUMBER` and `TYPE: ERROR`.
- **Reset Feature**: `Reset Values` button resets operands, equations, and error states.

### 4. Task 2 Rubric & Self-Check Verification
- Displays passing status verification for all three internship requirements:
  - Requirement 01: Interactive button binds click listener and cycles dynamic palette colours via DOM style mutations.
  - Requirement 02: Conditional logic parses 24-hr hours from Date() and yields Morning, Afternoon, or Evening.
  - Requirement 03: Two numerical inputs parsed via floating-point arithmetic with validation guarding against concatenation.

---

## Directory Structure
```
Level-1/
└── Task-2-JavaScript/
    ├── index.html        # Semantic HTML5 document following approved Stitch laboratory layout
    ├── styles.css        # Academic console CSS styling with responsive grid
    ├── script.js         # Modular vanilla JS for color cycling, clock, and calculator
    └── README.md         # Documentation & test verification guide
```

---

## How to Open and Test the Webpage

### Direct Browser Opening
1. Navigate to:
   `c:\Users\sansk\Desktop\Cognifyz-Internship\Level-1\Task-2-JavaScript\`
2. Double-click `index.html` to open it in Chrome, Edge, or Firefox.

### Interactive Test Walkthrough
1. **Button Colour Test**:
   - Click the **"Change My Colour"** button repeatedly.
   - Observe button background changes, the active color label updates, and the code terminal updates the hex string.
2. **Time-Based Greeting Test**:
   - Observe the detected local time and appropriate greeting on load.
   - Click `09:00`: Readout displays "Good Morning, Intern!" and highlights the Morning bracket.
   - Click `14:30`: Readout displays "Good Afternoon, Intern!" and highlights the Afternoon bracket.
   - Click `20:15`: Readout displays "Good Evening, Intern!" and highlights the Evening bracket.
   - Click `Live`: Returns to the current local system clock.
3. **Addition Calculator Test**:
   - Initial load shows `15 + 27 = 42`.
   - Change numbers to `12.5` and `7.5`, then click **Calculate Sum**: Result updates to `20`.
   - Clear one or both fields and click **Calculate Sum**: Shows red validation error alert and marks field invalid.
   - Click **Reset Values**: Inputs clear and return to clean ready state.
4. **Navigation Test**:
   - Click **Overview**, **Interactions**, and **Calculator** in the header to verify smooth section scrolling.
5. **Responsive Layout Test**:
   - Resize browser or toggle mobile emulation (`Ctrl + Shift + M`) to verify panels stack cleanly without horizontal overflow.
