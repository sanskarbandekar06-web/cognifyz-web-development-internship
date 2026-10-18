/**
 * Cognifyz Technologies Web Development Internship
 * Level 3 — Task 1: Image Manipulation (Gallery & Slideshow Lab)
 * Interactive Client Controller
 */

(function initImageManipulationLab() {
  'use strict';

  // ------------------------------------------------------------------------
  // 1. Local Media Collection (Verified local image assets)
  // ------------------------------------------------------------------------
  const mediaCollection = [
    {
      src: "images/alpine-peaks.png",
      title: "Alpine Morning Peaks",
      caption: "Alpine Morning Peaks — Majestic Dolomite Range in Morning Light",
      dim: "1920 × 1080 · Landscape",
      tag: "Alpine Peaks"
    },
    {
      src: "images/emerald-lake.png",
      title: "Emerald Pine Lake",
      caption: "Serene Emerald Pine Lake — Evergreen forest reflection during golden hour",
      dim: "1920 × 1080 · Golden Hour",
      tag: "Emerald Lake"
    },
    {
      src: "images/coastal-cliffs.png",
      title: "Coastal Cliffs",
      caption: "Coastal Cliffs — Dramatic turquoise ocean waves against rugged bluffs",
      dim: "1920 × 1080 · Seascape",
      tag: "Coastal Cliffs"
    },
    {
      src: "images/city-architecture.png",
      title: "Glass Skyscraper",
      caption: "Glass Skyscraper — Modern city architectural lines under clear sky",
      dim: "1920 × 1080 · Architecture",
      tag: "Modern City"
    },
    {
      src: "images/botanical-garden.png",
      title: "Botanical Greenhouse",
      caption: "Botanical Greenhouse — Exotic tropical flora and orchids in diffuse light",
      dim: "1920 × 1080 · Interior Flora",
      tag: "Greenhouse"
    },
    {
      src: "images/milky-way.png",
      title: "Milky Way Nightscape",
      caption: "Milky Way Nightscape — Celestial starry skies over tranquil horizon",
      dim: "1920 × 1080 · Astrophotography",
      tag: "Night Sky"
    }
  ];

  // ------------------------------------------------------------------------
  // 2. Interactive Image Gallery Logic (#gallery)
  // ------------------------------------------------------------------------
  const featImg = document.getElementById('featured-image');
  const featCaption = document.getElementById('featured-caption');
  const featDim = document.getElementById('featured-dim');
  const thumbs = document.querySelectorAll('.gallery-thumb');

  function selectGalleryItem(idx) {
    if (!featImg || idx < 0 || idx >= mediaCollection.length) return;

    // Smooth fade transition
    featImg.style.opacity = '0.3';

    setTimeout(() => {
      const data = mediaCollection[idx];
      featImg.src = data.src;
      featImg.alt = data.title;
      if (featCaption) {
        featCaption.textContent = data.caption + ' (Selected: ' + (idx + 1) + ' of ' + mediaCollection.length + ')';
      }
      if (featDim) {
        featDim.textContent = data.dim;
      }
      featImg.style.opacity = '1';
    }, 150);

    // Synchronize active states across all thumbnails
    thumbs.forEach((t, i) => {
      const badge = t.querySelector('.thumb-badge');
      const label = t.querySelector('.thumb-label') || t.querySelector('span');

      if (i === idx) {
        t.classList.remove('border-outline-variant/60', 'opacity-85');
        t.classList.add('border-primary', 'ring-2', 'ring-primary/20', 'opacity-100', 'is-active');
        t.setAttribute('aria-selected', 'true');
        if (label) {
          label.classList.add('text-primary', 'font-semibold');
          label.classList.remove('text-secondary', 'font-normal');
        }
        if (badge) badge.classList.remove('hidden');
      } else {
        t.classList.add('border-outline-variant/60', 'opacity-85');
        t.classList.remove('border-primary', 'ring-2', 'ring-primary/20', 'opacity-100', 'is-active');
        t.setAttribute('aria-selected', 'false');
        if (label) {
          label.classList.remove('text-primary', 'font-semibold');
          label.classList.add('text-secondary', 'font-normal');
        }
        if (badge) badge.classList.add('hidden');
      }
    });
  }

  thumbs.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      selectGalleryItem(idx);
    });

    btn.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectGalleryItem(idx);
      }
    });
  });

  // ------------------------------------------------------------------------
  // 3. Automatic Image Slideshow Logic (#slideshow)
  // ------------------------------------------------------------------------
  let currentSlide = 1; // Default initial slide (Emerald Lake, Slide 2 of 6)
  const slideImg = document.getElementById('slideshow-image');
  const slideCaption = document.getElementById('slideshow-caption');
  const slideCounter = document.getElementById('slideshow-counter');
  const dotContainer = document.getElementById('slideshow-dots');
  const dots = dotContainer ? dotContainer.querySelectorAll('button') : [];
  const prevBtn = document.getElementById('prev-slide-btn');
  const nextBtn = document.getElementById('next-slide-btn');
  const slideshowBox = document.getElementById('slideshow-container');
  const timerBadge = document.getElementById('slideshow-timer-badge');
  const stateIcon = document.getElementById('slideshow-state-icon');

  let slideInterval = null;
  const INTERVAL_TIME = 4000; // 4 seconds autonomous rotation

  function renderSlide(index) {
    if (!slideImg) return;
    currentSlide = (index + mediaCollection.length) % mediaCollection.length;
    const item = mediaCollection[currentSlide];

    slideImg.style.opacity = '0.2';
    setTimeout(() => {
      slideImg.src = item.src;
      slideImg.alt = item.caption;
      if (slideCaption) slideCaption.textContent = item.caption;
      if (slideCounter) {
        slideCounter.textContent = 'Slide ' + (currentSlide + 1) + ' of ' + mediaCollection.length;
      }
      slideImg.style.opacity = '1';
    }, 200);

    // Update pagination dots
    dots.forEach((dot, dIdx) => {
      if (dIdx === currentSlide) {
        dot.className = 'slide-dot h-2.5 w-6 rounded-full bg-primary-container transition-all';
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.className = 'slide-dot h-2.5 w-2.5 rounded-full bg-secondary-container/60 hover:bg-secondary-container transition-all';
        dot.setAttribute('aria-current', 'false');
      }
    });
  }

  function startTimer() {
    if (!slideInterval) {
      slideInterval = setInterval(() => {
        renderSlide(currentSlide + 1);
      }, INTERVAL_TIME);
      if (timerBadge) timerBadge.textContent = "Auto-advancing every 4.0s";
      if (stateIcon) stateIcon.className = "w-2 h-2 rounded-full bg-primary animate-ping";
    }
  }

  function pauseTimer() {
    if (slideInterval) {
      clearInterval(slideInterval);
      slideInterval = null;
      if (timerBadge) timerBadge.textContent = "Paused (Hover / Active Interaction)";
      if (stateIcon) stateIcon.className = "w-2 h-2 rounded-full bg-secondary";
    }
  }

  // Manual Previous & Next Chevrons
  if (prevBtn) {
    prevBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderSlide(currentSlide - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      renderSlide(currentSlide + 1);
    });
  }

  // Pagination Dot Clicks
  dots.forEach((dot, idx) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      renderSlide(idx);
    });
  });

  // Pause on hover or focus, resume on departure
  if (slideshowBox) {
    slideshowBox.addEventListener('mouseenter', pauseTimer);
    slideshowBox.addEventListener('mouseleave', startTimer);
    slideshowBox.addEventListener('focusin', pauseTimer);
    slideshowBox.addEventListener('focusout', startTimer);

    // Keyboard navigation within slideshow
    slideshowBox.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        renderSlide(currentSlide - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        renderSlide(currentSlide + 1);
      }
    });
  }

  // Document-level keyboard arrow navigation when slideshow is in view
  document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key === 'ArrowLeft') {
      const rect = slideshowBox ? slideshowBox.getBoundingClientRect() : null;
      if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
        renderSlide(currentSlide - 1);
      }
    } else if (e.key === 'ArrowRight') {
      const rect = slideshowBox ? slideshowBox.getBoundingClientRect() : null;
      if (rect && rect.top < window.innerHeight && rect.bottom > 0) {
        renderSlide(currentSlide + 1);
      }
    }
  });

  // ------------------------------------------------------------------------
  // 4. Accessible Mobile Navigation Drawer Controller
  // ------------------------------------------------------------------------
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenuIcon = document.getElementById('mobile-menu-icon');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');
  const mobileBackdrop = document.getElementById('mobile-nav-backdrop');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  function openMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.add('active');
    mobileBackdrop.classList.add('active');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'true');
    if (mobileMenuIcon) mobileMenuIcon.textContent = 'close';
  }

  function closeMobileMenu() {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.classList.remove('active');
    mobileBackdrop.classList.remove('active');
    if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
    if (mobileMenuIcon) mobileMenuIcon.textContent = 'menu';
  }

  function toggleMobileMenu() {
    if (!mobileDrawer) return;
    if (mobileDrawer.classList.contains('active')) {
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

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer && mobileDrawer.classList.contains('active')) {
      closeMobileMenu();
    }
  });

  // ------------------------------------------------------------------------
  // 5. Initialize Slideshow Timer Loop on Load
  // ------------------------------------------------------------------------
  startTimer();

  // Expose global methods for testing or debug access
  window.selectGalleryItem = selectGalleryItem;
  window.renderSlide = renderSlide;
  window.startSlideshowTimer = startTimer;
  window.pauseSlideshowTimer = pauseTimer;
})();
