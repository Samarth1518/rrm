document.addEventListener('DOMContentLoaded', () => {
  // Inject Hero
  const heroRoot = document.getElementById('about-hero-root');
  if (heroRoot) {
    heroRoot.innerHTML = HeroSection({
      title: 'About Hello Holidays',
      subtitle: 'Passionate about South India travel since day one',
      bgImage: 'https://images.unsplash.com/photo-1593693397690-362cb9666fc2?w=1600&q=80'
    });
  }

  // Inject Feature Cards
  const featuresGrid = document.getElementById('about-features-grid');
  if (featuresGrid) {
    const features = [
      { icon: '✈️', title: 'Expert Guides', description: 'Local experts who know the hidden gems of South India.' },
      { icon: '🛡️', title: 'Safe Travel', description: 'Sanitized vehicles and vetted accommodations for your safety.' },
      { icon: '💰', title: 'Best Prices', description: 'Unbeatable value with transparent pricing and no hidden costs.' },
      { icon: '🌟', title: '24/7 Support', description: 'We are always on call during your journey for complete peace of mind.' }
    ];
    featuresGrid.innerHTML = features.map(f => FeatureCard(f)).join('');
  }

  // Inject Stat Counters
  const statsGrid = document.getElementById('stats-grid');
  if (statsGrid) {
    statsGrid.innerHTML = [
      StatCounter({ target: 500, label: 'Tours Completed' }),
      StatCounter({ target: 10000, label: 'Happy Travelers' }),
      StatCounter({ target: 15, label: 'Years Experience' }),
      StatCounter({ target: 50, label: 'Destinations Covered' })
    ].join('');
  }

  // Inject CTA Button
  const aboutCtaNode = document.getElementById('about-cta-btn');
  if (aboutCtaNode) {
     aboutCtaNode.innerHTML = Button({ label: 'Book Now', variant: 'outline', href: 'https://wa.me/919000000000', className: '!border-white !text-white' });
  }
});

