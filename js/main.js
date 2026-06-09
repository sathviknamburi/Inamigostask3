/* ==========================================================================
   BRIGHT FUTURE FOUNDATION - GLOBAL INTERACTIVITY & BEHAVIORS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize behaviors
  initStickyHeader();
  initMobileNav();
  initScrollAnimations();
  initBackToTop();
  initCookieConsent();
  highlightActiveLink();
});

/**
 * Sticky Header Scroll Effect
 */
function initStickyHeader() {
  const header = document.querySelector('.header-wrapper');
  if (!header) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('header-scrolled');
    } else {
      header.classList.remove('header-scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  // Initial check in case page is loaded scrolled
  handleScroll();
}

/**
 * Mobile Navigation (Hamburger & Drawer)
 */
function initMobileNav() {
  const hamburger = document.querySelector('.hamburger');
  const overlay = document.querySelector('.mobile-nav-overlay');
  const drawer = document.querySelector('.mobile-nav-drawer');
  const closeBtn = document.querySelector('.close-btn');
  const mobileLinks = document.querySelectorAll('.mobile-nav-link');

  if (!hamburger || !overlay || !drawer) return;

  const toggleMenu = () => {
    drawer.classList.toggle('open');
    overlay.classList.toggle('open');
    // Toggle body scroll lock
    document.body.style.overflow = drawer.classList.contains('open') ? 'hidden' : '';
  };

  hamburger.addEventListener('click', toggleMenu);
  if (closeBtn) closeBtn.addEventListener('click', toggleMenu);
  overlay.addEventListener('click', toggleMenu);

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      // Small timeout to allow transition to trigger before closing drawer
      setTimeout(toggleMenu, 150);
    });
  });
}

/**
 * Scroll Animations using Intersection Observer
 */
function initScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-fade-in, .animate-slide-up');
  
  if ('IntersectionObserver' in window) {
    const observerOptions = {
      root: null, // viewport
      rootMargin: '0px',
      threshold: 0.1 // trigger when 10% of element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // Stop observing once animated
        }
      });
    }, observerOptions);

    animatedElements.forEach(el => observer.observe(el));
  } else {
    // Fallback for older browsers: show elements immediately
    animatedElements.forEach(el => el.classList.add('visible'));
  }
}

/**
 * Back to Top Button Logic
 */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.classList.add('visible');
    } else {
      btn.classList.remove('visible');
    }
  });

  btn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * Cookie Consent Popup
 */
function initCookieConsent() {
  // Check if banner is present in DOM (only on index.html or globally)
  const banner = document.getElementById('cookie-banner');
  if (!banner) return;

  const acceptBtn = document.getElementById('cookie-accept');
  const declineBtn = document.getElementById('cookie-decline');

  // Check LocalStorage
  const consent = localStorage.getItem('bff_cookie_consent');

  if (!consent) {
    // Display after 2 seconds delay
    setTimeout(() => {
      banner.classList.add('visible');
    }, 2000);
  }

  if (acceptBtn) {
    acceptBtn.addEventListener('click', () => {
      localStorage.setItem('bff_cookie_consent', 'accepted');
      banner.classList.remove('visible');
    });
  }

  if (declineBtn) {
    declineBtn.addEventListener('click', () => {
      localStorage.setItem('bff_cookie_consent', 'declined');
      banner.classList.remove('visible');
    });
  }
}

/**
 * Auto Highlight Active Navigation Link based on current page URL
 */
function highlightActiveLink() {
  const currentPath = window.location.pathname;
  let pageName = currentPath.substring(currentPath.lastIndexOf('/') + 1);
  
  if (pageName === '' || pageName === '/') {
    pageName = 'index.html';
  }

  const navLinks = document.querySelectorAll('.nav-link, .mobile-nav-link');
  navLinks.forEach(link => {
    const linkPath = link.getAttribute('href');
    if (linkPath === pageName) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}
