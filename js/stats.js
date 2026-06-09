/* ==========================================================================
   BRIGHT FUTURE FOUNDATION - STATISTICS COUNTERS ANIMATION
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initCounters();
});

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (counters.length === 0) return;

  const runCounter = (el) => {
    const target = parseFloat(el.getAttribute('data-target'));
    const duration = parseInt(el.getAttribute('data-duration')) || 2000; // default 2 seconds
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    const decimals = parseInt(el.getAttribute('data-decimals')) || 0;

    let startTimestamp = null;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      
      // Easing function: easeOutQuad
      const easeProgress = progress * (2 - progress);
      const currentValue = easeProgress * target;

      // Format output
      let formattedValue = '';
      if (decimals > 0) {
        formattedValue = currentValue.toFixed(decimals);
      } else {
        formattedValue = Math.floor(currentValue).toLocaleString('en-IN');
      }

      el.textContent = `${prefix}${formattedValue}${suffix}`;

      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        // Ensure exact target is printed at the end
        const finalValue = decimals > 0 ? target.toFixed(decimals) : target.toLocaleString('en-IN');
        el.textContent = `${prefix}${finalValue}${suffix}`;
      }
    };

    window.requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window) {
    const observerOptions = {
      threshold: 0.5 // trigger when 50% of card is visible
    };

    const statsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          runCounter(entry.target);
          observer.unobserve(entry.target); // Animates once
        }
      });
    }, observerOptions);

    counters.forEach(counter => statsObserver.observe(counter));
  } else {
    // Fallback: set values immediately
    counters.forEach(counter => {
      const target = counter.getAttribute('data-target');
      const prefix = counter.getAttribute('data-prefix') || '';
      const suffix = counter.getAttribute('data-suffix') || '';
      counter.textContent = `${prefix}${target}${suffix}`;
    });
  }
}
