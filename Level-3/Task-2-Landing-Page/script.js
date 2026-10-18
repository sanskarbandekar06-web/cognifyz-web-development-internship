/**
 * Cognifyz Technologies Web Development Internship
 * Level 3 — Task 2: Internship Landing Page
 * Client-Side Interactivity Controller
 */

(function initLandingPage() {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Configurable Internship Data (Clear placeholders, easily updated)
  // ------------------------------------------------------------------------
  const INTERNSHIP_CONFIG = {
    programTitle: "Web Developer Internship Opportunities at Cognifyz Technologies",
    duration: "[Internship Duration]",
    durationNote: "Flexible duration / confirmed upon offer",
    officialEmail: "[Official Email Address]",
    officialInquiriesUrl: "[Official Contact Form / URL]",
    officialLocation: "[Official Office Address / Location]",
    applicationPortalUrl: "#apply-portal"
  };

  // ------------------------------------------------------------------------
  // 2. Interactive Candidate Rubric Checklist (#qualifications)
  // ------------------------------------------------------------------------
  function updateCheckCount() {
    const checkboxes = document.querySelectorAll('.qualification-toggle');
    if (checkboxes.length === 0) return;

    const checked = Array.from(checkboxes).filter(cb => cb.checked).length;
    const total = checkboxes.length;
    const counter = document.getElementById('check-counter');

    if (counter) {
      counter.textContent = `${checked} of ${total} met`;
      if (checked === total) {
        counter.className = 'font-label-code text-label-code text-primary bg-surface-container px-3 py-1 rounded-full font-bold whitespace-nowrap flex-shrink-0 transition-colors';
      } else {
        counter.className = 'font-label-code text-label-code text-secondary bg-surface-container-high px-3 py-1 rounded-full font-bold whitespace-nowrap flex-shrink-0 transition-colors';
      }
    }
  }

  // Attach change listeners to all qualification checkboxes
  const checkInputs = document.querySelectorAll('.qualification-toggle');
  checkInputs.forEach(input => {
    input.addEventListener('change', updateCheckCount);
  });

  // Run initial calculation
  updateCheckCount();

  // ------------------------------------------------------------------------
  // 3. Accessible Mobile Navigation Menu Controller
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuIcon = document.getElementById('mobile-menu-icon');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileBackdrop = document.getElementById('mobile-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.add('active');
    mobileBackdrop.classList.add('active');
    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute('aria-expanded', 'true');
    }
    if (mobileMenuIcon) {
      mobileMenuIcon.textContent = 'close';
    }
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.remove('active');
    mobileBackdrop.classList.remove('active');
    if (mobileMenuBtn) {
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
    if (mobileMenuIcon) {
      mobileMenuIcon.textContent = 'menu';
    }
  }

  function toggleMobileMenu() {
    if (!mobileDrawer) return;
    const isOpen = mobileDrawer.classList.contains('active');
    if (isOpen) {
      closeMobileMenu();
    } else {
      openMobileMenu();
    }
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMobileMenu();
    });
  }

  if (mobileBackdrop) {
    mobileBackdrop.addEventListener('click', closeMobileMenu);
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close drawer on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  // ------------------------------------------------------------------------
  // 4. Application Call to Action Handler & Feedback Notification
  // ------------------------------------------------------------------------
  const applyTriggers = document.querySelectorAll('.apply-trigger');
  const confirmationToast = document.getElementById('application-confirmation');
  const closeToastBtn = document.getElementById('close-toast-btn');

  function handleApplicationTrigger(e) {
    if (e) e.preventDefault();
    if (confirmationToast) {
      confirmationToast.classList.remove('hidden');
      confirmationToast.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      const toastBtn = confirmationToast.querySelector('button');
      if (toastBtn) toastBtn.focus();
    }
  }

  applyTriggers.forEach(btn => {
    btn.addEventListener('click', handleApplicationTrigger);
  });

  if (closeToastBtn && confirmationToast) {
    closeToastBtn.addEventListener('click', () => {
      confirmationToast.classList.add('hidden');
    });
  }

  // Expose helper on window for backward-compatibility with inline handlers if needed
  window.updateCheckCount = updateCheckCount;
  window.handleApplicationTrigger = handleApplicationTrigger;

})();
