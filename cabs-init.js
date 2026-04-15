document.addEventListener('DOMContentLoaded', () => {
  // Inject Hero
  const heroRoot = document.getElementById('cabs-hero-root');
  if (heroRoot) {
    heroRoot.innerHTML = HeroSection({
      title: 'Super Cabs — Comfortable South India Travel',
      subtitle: 'Professional drivers, clean vehicles, transparent pricing',
      bgImage: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1600&q=80'
    });
  }

  // Inject Booking Modal
  const modalRoot = document.getElementById('booking-modal-root');
  if (modalRoot) {
    modalRoot.innerHTML = BookingModal();
  }

  // Cab Features
  const featuresGrid = document.getElementById('cab-features-grid');
  if (featuresGrid) {
    const features = [
      { icon: '🚗', title: 'AC Vehicles', description: 'Clean, sanitized fleet for your comfort.' },
      { icon: '👨‍✈️', title: 'Pro Drivers', description: 'Trained, polite, and punctual chauffeurs.' },
      { icon: '⏰', title: '24/7 Available', description: 'Day or night, we are ready to drive you.' },
      { icon: '💳', title: 'Clear Pricing', description: 'No hidden charges or surprise fees.' }
    ];
    featuresGrid.innerHTML = features.map(f => FeatureCard(f)).join('');
  }

  // Inject Tab Switcher and Cabs Grid
  const switcherRoot = document.getElementById('cab-switcher-root');
  const cabsGrid = document.getElementById('cabs-grid');

  if (switcherRoot && cabsGrid && window.cabData) {
    const tabs = [
      { id: 'mini', label: 'Mini' },
      { id: 'sedan', label: 'Sedan' },
      { id: 'suv', label: 'SUV' },
      { id: 'traveller', label: 'Traveller' },
      { id: 'airport', label: 'Airport Transfers' }
    ];

    let activeTab = 'mini';

    window.switchTab = function(id) {
       if (activeTab === id) return;
       activeTab = id;
       renderCabs();
    };

    function renderCabs() {
       switcherRoot.innerHTML = TabSwitcher({ tabs, activeTab });
       const activeData = window.cabData[activeTab] || [];
       cabsGrid.innerHTML = activeData.map(c => CabCard(c)).join('');
       
       setTimeout(() => {
          cabsGrid.querySelectorAll('.Hello-card').forEach((el, i) => {
             el.style.transitionDelay = `${i * 50}ms`;
             el.classList.add('visible');
          });
       }, 50);
    }

    renderCabs(); // Initial render
  }
});

// Modal Handlers
window.openBookingModal = function() {
  const overlay = document.getElementById('booking-modal-overlay');
  const content = document.getElementById('booking-modal-content');
  if (overlay && content) {
     overlay.classList.remove('opacity-0', 'pointer-events-none');
     content.classList.remove('scale-90');
     content.classList.add('scale-100');
     document.body.style.overflow = 'hidden';
  }
};

window.closeBookingModal = function() {
  const overlay = document.getElementById('booking-modal-overlay');
  const content = document.getElementById('booking-modal-content');
  if (overlay && content) {
     content.classList.remove('scale-100');
     content.classList.add('scale-90');
     overlay.classList.add('opacity-0', 'pointer-events-none');
     document.body.style.overflow = '';
     
     // reset form on close
     setTimeout(() => {
       const formContainer = document.getElementById('booking-modal-form-container');
       const success = document.getElementById('booking-success');
       if (formContainer && success) {
          formContainer.classList.remove('hidden');
          success.classList.add('hidden');
          success.classList.remove('flex');
          document.getElementById('Hello-booking-form').reset();
       }
     }, 300);
  }
};

window.handleBookingSubmit = function(e) {
  e.preventDefault();
  const formContainer = document.getElementById('booking-modal-form-container');
  const success = document.getElementById('booking-success');
  
  if (formContainer && success) {
     formContainer.classList.add('hidden');
     success.classList.remove('hidden');
     success.classList.add('flex', 'fade-up', 'visible');
  }
};

