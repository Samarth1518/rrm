document.addEventListener('DOMContentLoaded', () => {
  // Inject Hero
  const heroRoot = document.getElementById('packages-hero-root');
  if (heroRoot) {
    heroRoot.innerHTML = HeroSection({
      title: 'South India Tour Packages',
      subtitle: 'Handcrafted journeys across Karnataka, Kerala & Tamil Nadu',
      bgImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=1600&q=80'
    });
  }

  const grid = document.getElementById('all-packages-grid');
  const filters = document.getElementById('package-filters');

  if (grid && filters && window.tourPackages) {
    function renderPackages(filterState = 'all') {
      const filtered = filterState === 'all' 
        ? window.tourPackages 
        : window.tourPackages.filter(p => p.state === filterState);
      
      grid.innerHTML = filtered.map(pkg => TourCard(pkg)).join('');
      
      // re-trigger animations
      setTimeout(() => {
        grid.querySelectorAll('.Hello-card').forEach((el, i) => {
           el.style.transitionDelay = `${i * 50}ms`;
           el.classList.add('visible');
        });
      }, 50);
    }

    // Filter Buttons
    filters.addEventListener('click', (e) => {
      if (e.target.tagName === 'BUTTON') {
        // update active state
        Array.from(filters.children).forEach(btn => {
          btn.classList.remove('bg-[var(--accent)]', 'text-white');
          btn.classList.add('bg-white', 'text-[var(--text-light)]');
        });
        e.target.classList.remove('bg-white', 'text-[var(--text-light)]');
        e.target.classList.add('bg-[var(--accent)]', 'text-white');
        
        renderPackages(e.target.dataset.filter);
      }
    });

    renderPackages('all'); // initial render
  }
});

