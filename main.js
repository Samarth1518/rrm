// main.js
document.addEventListener('DOMContentLoaded', () => {
  // Inject global components
  const navRoot = document.getElementById('navbar-root');
  if (navRoot) navRoot.innerHTML = Navbar();

  const footerRoot = document.getElementById('footer-root');
  if (footerRoot) footerRoot.innerHTML = Footer();

  document.body.insertAdjacentHTML('beforeend', WhatsAppButton());

  initStickyNavbar();
  initScrollAnimations();
  initParallax();
  
  // Trigger initial fade-up for elements above fold
  setTimeout(() => {
    document.querySelectorAll('.fade-up').forEach(el => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  }, 100);
});

function initStickyNavbar() {
  const nav = document.getElementById('site-nav');
  if (!nav) return;
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('py-2', 'shadow-lg');
      nav.classList.remove('py-3', 'shadow-md');
    } else {
      nav.classList.add('py-3', 'shadow-md');
      nav.classList.remove('py-2', 'shadow-lg');
    }
  });
}

function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        if (entry.target.classList.contains('stat-counter') && !entry.target.dataset.counted) {
          triggerStat(entry.target);
          entry.target.dataset.counted = 'true';
        }
      }
    });
  }, { threshold: 0.15 });

  // Observe existing elements
  document.querySelectorAll('.fade-up, .stat-counter').forEach(el => observer.observe(el));

  // Automatically observe newly added elements using MutationObserver
  const mutationObserver = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      mutation.addedNodes.forEach((node) => {
        if (node.nodeType === 1) { // Element node
          if (node.classList.contains('fade-up') || node.classList.contains('stat-counter')) {
            observer.observe(node);
          }
          // Check descendants
          node.querySelectorAll('.fade-up, .stat-counter').forEach(el => observer.observe(el));
        }
      });
    });
  });

  mutationObserver.observe(document.body, { childList: true, subtree: true });
}

function triggerStat(counterEl) {
  const statNum = counterEl.querySelector('.stat-number');
  if (!statNum) return;
  const target = parseInt(statNum.getAttribute('data-target'), 10);
  const duration = 2000;
  let current = 0;
  
  const timer = setInterval(() => {
    current += Math.ceil(target / (duration / 50));
    if (current >= target) {
      statNum.innerText = target.toLocaleString('en-IN');
      clearInterval(timer);
    } else {
      statNum.innerText = current.toLocaleString('en-IN');
    }
  }, 50);
}

function initParallax() {
  window.addEventListener('scroll', () => {
    const windowHeight = window.innerHeight;
    document.querySelectorAll('.parallax-container').forEach(container => {
      const rect = container.getBoundingClientRect();
      if (rect.top < windowHeight && rect.bottom > 0) {
        const img = container.querySelector('.parallax-bg');
        if (!img) return;
        const speed = img.dataset.speed || 0.2;
        // Calculate offset based on container's position in viewport
        const centerOffset = (rect.top + rect.height/2) - windowHeight/2;
        img.style.transform = `translateY(${centerOffset * speed}px) scale(1.15)`;
      }
    });
  });
}

window.toggleMobileMenu = function() {
  const menu = document.getElementById('mobile-menu-overlay');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');
  
  if (!menu) return;
  
  if (menu.classList.contains('-translate-x-full')) {
    menu.classList.remove('-translate-x-full');
    menu.classList.add('translate-x-0');
    if (menuIcon) menuIcon.classList.add('hidden');
    if (closeIcon) closeIcon.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  } else {
    menu.classList.add('-translate-x-full');
    menu.classList.remove('translate-x-0');
    if (menuIcon) menuIcon.classList.remove('hidden');
    if (closeIcon) closeIcon.classList.add('hidden');
    document.body.style.overflow = '';
  }
};
window.handleBookingSubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  const countryCode = form.querySelector('[name="country-code"]')?.value || "";
  const phone = form.querySelector('[name="phone"]')?.value || "";
  const name = form.querySelector('input[type="text"]')?.value || "Traveler";
  
  console.log(`Booking submitted for ${name}: ${countryCode} ${phone}`);
  
  // Visual Feedback
  const formContainer = document.getElementById('booking-modal-form-container');
  const successMessage = document.getElementById('booking-success');
  if (formContainer && successMessage) {
    formContainer.classList.add('hidden');
    successMessage.classList.remove('hidden');
    successMessage.classList.add('flex');
  }
};

window.handleCustomSubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  const countryCode = form.querySelector('[name="country-code"]')?.value || "";
  const phone = form.querySelector('[name="phone"]')?.value || "";
  
  console.log(`Custom enquiry submitted: ${countryCode} ${phone}`);
  
  const formContainer = document.getElementById('custom-form-container');
  const successMessage = document.getElementById('custom-success');
  if (formContainer && successMessage) {
    form.classList.add('hidden');
    successMessage.classList.remove('hidden');
  }
};

window.closeBookingModal = () => {
  const modal = document.getElementById('booking-modal-overlay');
  const formContainer = document.getElementById('booking-modal-form-container');
  const successMessage = document.getElementById('booking-success');
  
  if (modal) {
    modal.classList.add('opacity-0', 'pointer-events-none');
    modal.classList.remove('opacity-100', 'pointer-events-auto');
    document.body.style.overflow = '';
    
    // Reset for next time (after transition)
    setTimeout(() => {
      if (formContainer) formContainer.classList.remove('hidden');
      if (successMessage) {
        successMessage.classList.add('hidden');
        successMessage.classList.remove('flex');
      }
    }, 300);
  }
};

window.openBookingModal = () => {
  const modal = document.getElementById('booking-modal-overlay');
  if (modal) {
    modal.classList.remove('opacity-0', 'pointer-events-none');
    modal.classList.add('opacity-100', 'pointer-events-auto');
    document.body.style.overflow = 'hidden';
  }
};

window.resetCustomForm = () => {
  const form = document.getElementById('Hello-custom-form');
  const success = document.getElementById('custom-success');
  if (form && success) {
    form.classList.remove('hidden');
    success.classList.add('hidden');
    form.reset();
  }
};
window.handleContactSubmit = (e) => {
  e.preventDefault();
  const form = e.target;
  const countryCode = form.querySelector('[name="country-code"]')?.value || "";
  const phone = form.querySelector('[name="phone"]')?.value || "";
  
  console.log(`Contact form submitted: ${countryCode} ${phone}`);
  
  const formContainer = document.getElementById('contact-form-container');
  const successMessage = document.getElementById('contact-success');
  if (formContainer && successMessage) {
    form.classList.add('hidden');
    successMessage.classList.remove('hidden');
  }
};

window.resetContactForm = () => {
  const form = document.getElementById('Hello-contact-form');
  const success = document.getElementById('contact-success');
  if (form && success) {
    form.classList.remove('hidden');
    success.classList.add('hidden');
    form.reset();
  }
};

