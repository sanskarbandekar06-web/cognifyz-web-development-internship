/**
 * ==============================================================================
 * COGNIFYZ TECHNOLOGIES INTERNSHIP — LEVEL 1, TASK 2: JAVASCRIPT
 * Script: script.js
 * Purpose: Interactive Laboratory Functionality
 *  1. Button Colour Interaction with Accessible Palette Cycling
 *  2. Time-Based Greeting with 24-Hour Bracket Evaluation & Simulation
 *  3. Addition Calculator with Explicit Type Casting & Validation
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     MODULE 01: BUTTON COLOUR INTERACTION
     ========================================================================== */
  
  // Palette of distinct, accessible colors with names and hex codes
  const colorPalette = [
    { hex: '#104ed8', name: 'Royal Blue' },
    { hex: '#059669', name: 'Emerald Green' },
    { hex: '#7c3aed', name: 'Deep Violet' },
    { hex: '#dc2626', name: 'Crimson Red' },
    { hex: '#d97706', name: 'Amber Orange' }
  ];

  let currentColorIndex = 0;

  const colorCycleBtn = document.getElementById('colorCycleBtn');
  const activeColorLabel = document.getElementById('activeColorLabel');
  const colorSwatchesContainer = document.getElementById('colorSwatches');
  const codeColorHex = document.getElementById('codeColorHex');

  /**
   * Initializes the swatch dots in the UI
   */
  function initializeSwatches() {
    if (!colorSwatchesContainer) return;
    colorSwatchesContainer.innerHTML = '';

    colorPalette.forEach((color, index) => {
      const dot = document.createElement('span');
      dot.className = `swatch-dot ${index === currentColorIndex ? 'active' : ''}`;
      dot.style.backgroundColor = color.hex;
      dot.setAttribute('title', `${color.name} (${color.hex})`);
      dot.setAttribute('role', 'button');
      dot.setAttribute('tabindex', '0');
      dot.setAttribute('aria-label', `Select ${color.name}`);

      // Allow direct swatch selection via click or Enter key
      const selectColor = () => applyColor(index);
      dot.addEventListener('click', selectColor);
      dot.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectColor();
        }
      });

      colorSwatchesContainer.appendChild(dot);
    });
  }

  /**
   * Applies the selected color to the button, labels, and swatch indicators
   * @param {number} index
   */
  function applyColor(index) {
    currentColorIndex = index;
    const color = colorPalette[currentColorIndex];

    // 1. Update button styling
    if (colorCycleBtn) {
      colorCycleBtn.style.backgroundColor = color.hex;
    }

    // 2. Update active label
    if (activeColorLabel) {
      activeColorLabel.textContent = `${color.hex} (${color.name})`;
    }

    // 3. Update active swatch ring
    if (colorSwatchesContainer) {
      const dots = colorSwatchesContainer.querySelectorAll('.swatch-dot');
      dots.forEach((dot, idx) => {
        dot.classList.toggle('active', idx === currentColorIndex);
      });
    }

    // 4. Update the live code terminal hex string
    if (codeColorHex) {
      codeColorHex.textContent = `"${color.hex}"`;
    }
  }

  // Bind click listener on "Change My Colour" button
  if (colorCycleBtn) {
    colorCycleBtn.addEventListener('click', () => {
      const nextIndex = (currentColorIndex + 1) % colorPalette.length;
      applyColor(nextIndex);
    });
  }

  // Initialize Module 01
  initializeSwatches();
  applyColor(0);


  /* ==========================================================================
     MODULE 02: TIME-BASED GREETING
     ========================================================================== */

  const detectedTimeDisplay = document.getElementById('detectedTimeDisplay');
  const greetingHeading = document.getElementById('greetingHeading');
  const greetingBracketSubtext = document.getElementById('greetingBracketSubtext');
  const greetingIconBox = document.getElementById('greetingIconBox');
  const simButtons = document.querySelectorAll('.sim-btn');

  const bracketMorning = document.getElementById('bracketMorning');
  const bracketAfternoon = document.getElementById('bracketAfternoon');
  const bracketEvening = document.getElementById('bracketEvening');

  // SVG Icons for time of day
  const icons = {
    morning: `
      <svg class="greeting-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
      </svg>`,
    afternoon: `
      <svg class="greeting-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 2v2"></path>
        <path d="M4.93 4.93l1.41 1.41"></path>
        <path d="M20 12h2"></path>
        <path d="M2 12h2"></path>
        <path d="M17.66 6.34l1.41-1.41"></path>
        <path d="M16 12a4 4 0 1 1-8 0"></path>
        <path d="M4 18h16"></path>
      </svg>`,
    evening: `
      <svg class="greeting-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
      </svg>`
  };

  // State: whether we are currently simulating a specific time
  let simulationHour = null;

  /**
   * Evaluates the active time bracket based on 24-hour decimal/integer value
   * Bracket boundaries:
   *  - Morning: 05:00 - 11:59 (hours >= 5 && hours < 12)
   *  - Afternoon: 12:00 - 17:59 (hours >= 12 && hours < 18)
   *  - Evening: 18:00 - 04:59 (hours >= 18 || hours < 5)
   * @param {number} hourFloat
   */
  function evaluateTimeGreeting(hourFloat, displayTimeString) {
    let bracket = 'evening';
    let title = 'Good Evening, Intern!';
    let bracketRange = '18:00 – 04:59';
    let iconSvg = icons.evening;

    if (hourFloat >= 5 && hourFloat < 12) {
      bracket = 'morning';
      title = 'Good Morning, Intern!';
      bracketRange = '05:00 – 11:59';
      iconSvg = icons.morning;
    } else if (hourFloat >= 12 && hourFloat < 18) {
      bracket = 'afternoon';
      title = 'Good Afternoon, Intern!';
      bracketRange = '12:00 – 17:59';
      iconSvg = icons.afternoon;
    }

    // Update DOM Readout
    if (detectedTimeDisplay) {
      detectedTimeDisplay.textContent = `DETECTED TIME: ${displayTimeString}`;
    }
    if (greetingHeading) {
      greetingHeading.textContent = title;
    }
    if (greetingBracketSubtext) {
      greetingBracketSubtext.textContent = `Operational bracket: ${bracketRange} (Current: ${displayTimeString})`;
    }
    if (greetingIconBox) {
      greetingIconBox.innerHTML = iconSvg;
    }

    // Highlight active bracket card in the legend
    if (bracketMorning && bracketAfternoon && bracketEvening) {
      bracketMorning.classList.toggle('active', bracket === 'morning');
      bracketAfternoon.classList.toggle('active', bracket === 'afternoon');
      bracketEvening.classList.toggle('active', bracket === 'evening');
    }
  }

  /**
   * Refreshes the greeting based on current local clock or simulation override
   */
  function updateGreeting() {
    if (simulationHour !== null) {
      const wholeHours = Math.floor(simulationHour);
      const minutes = Math.round((simulationHour - wholeHours) * 60);
      const timeStr = `${String(wholeHours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
      evaluateTimeGreeting(simulationHour, timeStr);
      return;
    }

    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const hourFloat = hours + minutes / 60;
    const timeStr = `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
    evaluateTimeGreeting(hourFloat, timeStr);
  }

  // Bind Simulation Buttons
  simButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      simButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const hourAttr = btn.getAttribute('data-hour');
      if (hourAttr === 'live') {
        simulationHour = null;
      } else {
        simulationHour = parseFloat(hourAttr);
      }
      updateGreeting();
    });
  });

  // Automatically update live clock every 10 seconds
  setInterval(() => {
    if (simulationHour === null) {
      updateGreeting();
    }
  }, 10000);

  // Initialize Module 02
  updateGreeting();


  /* ==========================================================================
     MODULE 03: ADDITION CALCULATOR & TYPE CASTING
     ========================================================================== */

  const calcForm = document.getElementById('calculatorForm');
  const inputA = document.getElementById('firstNumber');
  const inputB = document.getElementById('secondNumber');
  const calcOutputCard = document.getElementById('calcOutputCard');
  const typeBadge = document.getElementById('typeBadge');
  const evaluatedResultValue = document.getElementById('evaluatedResultValue');
  const equationPill = document.getElementById('equationPill');
  const calcFeedback = document.getElementById('calcFeedback');
  const resetCalcBtn = document.getElementById('resetCalcBtn');

  /**
   * Performs arithmetic calculation with explicit floating-point casting
   */
  function calculateSum() {
    const rawA = inputA.value.trim();
    const rawB = inputB.value.trim();

    // Reset error styling
    inputA.classList.remove('is-invalid');
    inputB.classList.remove('is-invalid');
    calcFeedback.className = 'calc-feedback';
    calcFeedback.textContent = '';

    // Validation 1: Check for empty input strings
    if (rawA === '' || rawB === '') {
      if (rawA === '') inputA.classList.add('is-invalid');
      if (rawB === '') inputB.classList.add('is-invalid');

      calcFeedback.className = 'calc-feedback is-visible error';
      calcFeedback.textContent = 'Please enter valid numerical values in both operand fields.';

      typeBadge.textContent = 'TYPE: ERROR';
      typeBadge.className = 'type-badge error';
      evaluatedResultValue.textContent = 'NaN';
      evaluatedResultValue.className = 'evaluated-value error';
      equationPill.textContent = 'Invalid Input Values';
      return;
    }

    // Explicit numeric conversion via parseFloat()
    const numA = parseFloat(rawA);
    const numB = parseFloat(rawB);

    // Validation 2: Ensure both are legitimate numbers
    if (isNaN(numA) || isNaN(numB)) {
      if (isNaN(numA)) inputA.classList.add('is-invalid');
      if (isNaN(numB)) inputB.classList.add('is-invalid');

      calcFeedback.className = 'calc-feedback is-visible error';
      calcFeedback.textContent = 'Input value could not be parsed as a valid number.';

      typeBadge.textContent = 'TYPE: ERROR';
      typeBadge.className = 'type-badge error';
      evaluatedResultValue.textContent = 'NaN';
      evaluatedResultValue.className = 'evaluated-value error';
      equationPill.textContent = 'Invalid Input Values';
      return;
    }

    // Arithmetic addition (not string concatenation!)
    const sum = numA + numB;

    // Clean rounding for floating point representations (e.g. 0.1 + 0.2)
    const roundedSum = Math.round(sum * 1e10) / 1e10;

    // Update Output Display
    typeBadge.textContent = 'TYPE: NUMBER';
    typeBadge.className = 'type-badge';
    evaluatedResultValue.textContent = roundedSum;
    evaluatedResultValue.className = 'evaluated-value';
    equationPill.textContent = `${numA} + ${numB} = ${roundedSum}`;
  }

  // Handle Calculator Form Submission
  if (calcForm) {
    calcForm.addEventListener('submit', (e) => {
      e.preventDefault();
      calculateSum();
    });
  }

  // Handle Reset Button
  if (resetCalcBtn) {
    resetCalcBtn.addEventListener('click', () => {
      inputA.value = '';
      inputB.value = '';
      inputA.classList.remove('is-invalid');
      inputB.classList.remove('is-invalid');
      calcFeedback.className = 'calc-feedback';
      calcFeedback.textContent = '';

      typeBadge.textContent = 'TYPE: READY';
      typeBadge.className = 'type-badge';
      evaluatedResultValue.textContent = '0';
      evaluatedResultValue.className = 'evaluated-value';
      equationPill.textContent = 'Enter numbers and click Calculate';
      inputA.focus();
    });
  }

  // Clear validation error when user begins typing again
  [inputA, inputB].forEach((inp) => {
    inp.addEventListener('input', () => {
      if (inp.classList.contains('is-invalid')) {
        inp.classList.remove('is-invalid');
        calcFeedback.className = 'calc-feedback';
        calcFeedback.textContent = '';
      }
    });
  });

  // Calculate default initial values (15 + 27 = 42) to match reference mockup
  calculateSum();


  /* ==========================================================================
     ACTIVE NAVIGATION LINK TRACKING
     ========================================================================== */

  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    let current = 'overview';
    const scrollPosition = window.scrollY + 120;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
    });
  });
});
