/**
 * NUCLEAR Image Reliability System for Hello Holidays
 * Handles image loading errors with a 4-tier fallback system.
 */
(function() {
  const FALLBACK_DOMAINS = [
    { name: 'Unsplash', pattern: /unsplash\.com/ },
    { name: 'LoremFlickr', pattern: /loremflickr\.com/ },
    { name: 'Picsum', pattern: /picsum\.photos/ }
  ];

  function handleImageError(event) {
    const img = event.target;
    if (img.tagName !== 'IMG') return;

    // Prevent infinite loops properly
    let count = parseInt(img.getAttribute('data-fallback-count') || '0');
    if (count >= 3) {
      finalizeFailure(img);
      return;
    }
    img.setAttribute('data-fallback-count', (count + 1).toString());

    const currentSrc = img.src;
    const w = img.getAttribute('width') || 800;
    const h = img.getAttribute('height') || 600;
    const seed = (img.alt || 'nature_travel').replace(/\s+/g, '_').toLowerCase();

    console.warn(`[Hello-IMG] Error on attempt ${count + 1}: ${currentSrc} | seed: ${seed}`);

    // Always strip problematic attributes on failure
    img.removeAttribute('crossorigin');
    img.removeAttribute('referrerpolicy');

    if (count === 0) {
      // Tier 2: LoremFlickr (Different Domain)
      img.src = `https://loremflickr.com/${w}/${h}/${seed},nature,landscape/all?lock=${Math.floor(Math.random() * 1000)}`;
    } else if (count === 1) {
      // Tier 3: Picsum (Final CDN)
      img.src = `https://picsum.photos/seed/${seed}_${Math.floor(Math.random() * 1000)}/${w}/${h}`;
    } else {
      // Tier 4: CSS Fallback
      finalizeFailure(img);
    }
  }

  function finalizeFailure(img) {
    img.style.display = 'none';
    img.parentElement.classList.add('bg-travel-gradient');
    
    // Look for a specific theme class in the parent to apply specific colors
    const parent = img.closest('.Hello-card, .parallax-container');
    if (parent) {
      // Ensure it has some visual presence
      parent.style.minHeight = '250px';
    }
  }

  // Global error listener (Captured phase)
  window.addEventListener('error', handleImageError, true);

  // Initialize existing images
  function init() {
    document.querySelectorAll('img').forEach(img => {
      // Remove potentially problematic attributes
      img.removeAttribute('crossorigin');
      img.removeAttribute('referrerpolicy');
      
      // Add a placeholder to prevent broken icon flash
      if (!img.complete || img.naturalHeight === 0) {
        // Only if it's not a tiny icon
        if (img.offsetWidth > 50) {
          img.classList.add('skeleton');
        }
      }

      img.onload = () => img.classList.remove('skeleton');
      
      // If already broken
      if (img.complete && img.naturalHeight === 0) {
        handleImageError({ target: img });
      }
    });

    // Handle Parallax Backgrounds specifically
    document.querySelectorAll('.parallax-bg').forEach(bg => {
       bg.addEventListener('error', () => {
          bg.parentElement.classList.add('bg-travel-gradient');
          bg.style.display = 'none';
       });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Watch for dynamic images (components)
  const observer = new MutationObserver((mutations) => {
    mutations.forEach(mutation => {
      mutation.addedNodes.forEach(node => {
        if (node.nodeType === 1) {
          if (node.tagName === 'IMG') {
            node.removeAttribute('crossorigin');
            node.addEventListener('error', handleImageError);
          }
          node.querySelectorAll('img').forEach(img => {
            img.removeAttribute('crossorigin');
            img.addEventListener('error', handleImageError);
          });
        }
      });
    });
  });

  function startObserver() {
    const target = document.body || document.documentElement;
    if (target) {
      observer.observe(target, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver);
  } else {
    startObserver();
  }
})();

