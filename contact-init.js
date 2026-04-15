document.addEventListener('DOMContentLoaded', () => {
  // Inject Hero
  const heroRoot = document.getElementById('contact-hero-root');
  if (heroRoot) {
    heroRoot.innerHTML = HeroSection({
      title: 'Get In Touch',
      subtitle: "We'd love to hear from you — let's plan your next adventure",
      bgImage: 'https://images.unsplash.com/photo-1506461883276-594a12b11cf3?w=1600&q=80'
    });
  }

  // Inject Form
  const formRoot = document.getElementById('contact-form-root');
  if (formRoot) {
    formRoot.innerHTML = ContactForm();
  }
});

// Form Handlers
window.handleContactSubmit = function(e) {
  e.preventDefault();
  const form = document.getElementById('Hello-contact-form');
  const success = document.getElementById('contact-success');
  
  if (form && success) {
    form.classList.add('hidden');
    success.classList.remove('hidden');
    success.classList.add('fade-up', 'visible');
  }
};

window.resetContactForm = function() {
  const form = document.getElementById('Hello-contact-form');
  const success = document.getElementById('contact-success');
  
  if (form && success) {
    form.reset();
    success.classList.add('hidden');
    form.classList.remove('hidden');
  }
};

