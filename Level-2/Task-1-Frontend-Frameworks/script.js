/**
 * ==============================================================================
 * COGNIFYZ TECHNOLOGIES INTERNSHIP — LEVEL 2, TASK 1: FRONTEND FRAMEWORKS
 * Script: script.js
 * Purpose:
 *  1. Dynamic Bootstrap Breakpoint & Column Span Readout
 *  2. Desktop and Mobile Tab Navigation Synchronization
 *  3. Task Assessment Verification Modal Interaction
 * ==============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  /* ==========================================================================
     1. BREAKPOINT & RESPONSIVE GRID MONITOR
     ========================================================================== */

  const activeBreakpointLabel = document.getElementById('activeBreakpointLabel');
  const bpPillXS = document.getElementById('bpPillXS');
  const bpPillSM = document.getElementById('bpPillSM');
  const bpPillMD = document.getElementById('bpPillMD');
  const bpPillLG = document.getElementById('bpPillLG');
  const colIndicators = document.querySelectorAll('.bs-col-indicator');

  const pillsMap = {
    xs: bpPillXS,
    sm: bpPillSM,
    md: bpPillMD,
    lg: bpPillLG
  };

  /**
   * Updates the UI breakpoint readout based on viewport width
   */
  function updateBreakpointReadout() {
    const width = window.innerWidth;
    let currentBp = 'xs';
    let statusText = 'mobile-fluid';
    let colText = 'COL-12';

    if (width >= 992) {
      currentBp = 'lg';
      statusText = 'wide-desktop';
      colText = 'COL-LG-4';
    } else if (width >= 768) {
      currentBp = 'md';
      statusText = 'desktop-grid';
      colText = 'COL-MD-4';
    } else if (width >= 576) {
      currentBp = 'sm';
      statusText = 'tablet-grid';
      colText = 'COL-SM-6';
    } else {
      currentBp = 'xs';
      statusText = 'mobile-fluid';
      colText = 'COL-12';
    }

    // Update Breakpoint Label
    if (activeBreakpointLabel) {
      activeBreakpointLabel.textContent = statusText;
    }

    // Update Active Pill
    Object.keys(pillsMap).forEach((bpKey) => {
      const pill = pillsMap[bpKey];
      if (pill) {
        pill.classList.toggle('active', bpKey === currentBp);
      }
    });

    // Update dynamic column badge text on the cards
    colIndicators.forEach((ind, index) => {
      const paddedIndex = String(index + 1).padStart(2, '0');
      ind.textContent = `${paddedIndex} / ${colText}`;
    });
  }

  window.addEventListener('resize', updateBreakpointReadout);
  updateBreakpointReadout();


  /* ==========================================================================
     2. NAVIGATION SYNCHRONIZATION (DESKTOP NAV & MOBILE TABS)
     ========================================================================== */

  const desktopNavLinks = document.querySelectorAll('.desktop-nav .nav-link');
  const mobileTabs = document.querySelectorAll('.mobile-bottom-nav .mobile-tab');
  const sections = document.querySelectorAll('section[id]');

  /**
   * Synchronizes active classes on scroll
   */
  function syncActiveNav() {
    let currentSectionId = 'overview';
    const scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = section.getAttribute('id');
      }
    });

    // Update desktop nav
    desktopNavLinks.forEach((link) => {
      const href = link.getAttribute('href');
      link.classList.toggle('active', href === `#${currentSectionId}`);
    });

    // Update mobile bottom nav
    mobileTabs.forEach((tab) => {
      const href = tab.getAttribute('href');
      tab.classList.toggle('active', href === `#${currentSectionId}`);
    });
  }

  window.addEventListener('scroll', syncActiveNav, { passive: true });
  syncActiveNav();


  /* ==========================================================================
     3. TASK ASSESSMENT VALIDATION MODAL
     ========================================================================== */

  const validateBtn = document.getElementById('validateFrameworksBtn');
  const modal = document.getElementById('validationModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  const confirmModalBtn = document.getElementById('confirmModalBtn');

  function openModal() {
    if (modal) {
      modal.style.display = 'flex';
      confirmModalBtn.focus();
    }
  }

  function closeModal() {
    if (modal) {
      modal.style.display = 'none';
      if (validateBtn) validateBtn.focus();
    }
  }

  if (validateBtn) {
    validateBtn.addEventListener('click', openModal);
  }

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (confirmModalBtn) {
    confirmModalBtn.addEventListener('click', closeModal);
  }

  // Close modal when clicking backdrop or pressing Escape
  window.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.style.display === 'flex') {
      closeModal();
    }
  });
});
