/* ==========================================================================
   BRIGHT FUTURE FOUNDATION - GALLERY INTERACTIONS (FILTERING & LIGHTBOX)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initGallery();
});

function initGallery() {
  const tabs = document.querySelectorAll('.gallery-tab');
  const items = document.querySelectorAll('.gallery-item');
  const lightbox = document.getElementById('lightbox');

  if (items.length === 0) return; // Not on gallery page

  // Category Filtering
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Set active tab
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.dataset.filter;

      items.forEach(item => {
        // We add animate fade-in effects during filtering
        item.style.transition = 'transform 0.4s ease, opacity 0.4s ease';
        
        if (filterValue === 'all' || item.dataset.category === filterValue) {
          item.style.display = 'block';
          // Force layout reflow before opacity change for smooth entry
          item.offsetHeight;
          item.style.opacity = '1';
          item.style.transform = 'scale(1)';
        } else {
          item.style.opacity = '0';
          item.style.transform = 'scale(0.95)';
          // Delay display setting to allow fade transition
          setTimeout(() => {
            if (item.style.opacity === '0') {
              item.style.display = 'none';
            }
          }, 350);
        }
      });
    });
  });

  // Lightbox Implementation
  const lightboxImg = lightbox.querySelector('.lightbox-img');
  const lightboxCaption = lightbox.querySelector('.lightbox-caption');
  const closeBtn = lightbox.querySelector('.lightbox-close');
  const prevBtn = lightbox.querySelector('.lightbox-prev');
  const nextBtn = lightbox.querySelector('.lightbox-next');
  const shareCopy = lightbox.querySelector('.lightbox-share-copy');

  let currentVisibleItems = [];
  let currentIndex = 0;

  // Update visible items list based on current filters
  const updateVisibleItemsList = () => {
    currentVisibleItems = Array.from(items).filter(item => item.style.display !== 'none');
  };

  const showLightboxImage = (index) => {
    if (index < 0) index = currentVisibleItems.length - 1;
    if (index >= currentVisibleItems.length) index = 0;

    currentIndex = index;
    const targetItem = currentVisibleItems[currentIndex];
    if (!targetItem) return;

    const img = targetItem.querySelector('img');
    const caption = targetItem.querySelector('.gallery-caption').textContent;

    // Reset image transform classes to trigger enter animation
    lightboxImg.style.opacity = '0';
    lightboxImg.style.transform = 'scale(0.95)';

    setTimeout(() => {
      lightboxImg.src = img.src;
      lightboxCaption.textContent = caption;
      lightboxImg.style.opacity = '1';
      lightboxImg.style.transform = 'scale(1)';
    }, 150);
  };

  // Attach click listener to gallery items
  items.forEach(item => {
    item.style.display = 'block'; // Ensure initialized
    item.addEventListener('click', () => {
      updateVisibleItemsList();
      const index = currentVisibleItems.indexOf(item);
      if (index !== -1) {
        lightbox.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock page scroll
        showLightboxImage(index);
      }
    });
  });

  // Navigation handlers
  const closeLightbox = () => {
    lightbox.classList.remove('open');
    document.body.style.overflow = '';
    lightboxImg.src = '';
  };

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => {
    // Close if clicked on dark backdrop background, not container contents
    if (e.target === lightbox || e.target.classList.contains('lightbox-container')) {
      closeLightbox();
    }
  });

  prevBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showLightboxImage(currentIndex - 1);
  });

  nextBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    showLightboxImage(currentIndex + 1);
  });

  // Keyboard navigation support
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('open')) return;

    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') showLightboxImage(currentIndex - 1);
    if (e.key === 'ArrowRight') showLightboxImage(currentIndex + 1);
  });

  // Copy shareable link mockup
  if (shareCopy) {
    shareCopy.addEventListener('click', (e) => {
      e.stopPropagation();
      const url = window.location.href;
      navigator.clipboard.writeText(url)
        .then(() => {
          alert('Gallery link copied to clipboard!');
        })
        .catch(() => {
          alert('Could not copy link. Feel free to copy from URL bar.');
        });
    });
  }
}
