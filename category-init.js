document.addEventListener('DOMContentLoaded', () => {
  const metaState = document.getElementById('category-state-data');
  if (!metaState || !window.tourPackages) return;
  
  const state = metaState.dataset.state;
  const grid = document.getElementById('category-grid');
  
  if (grid) {
    const packages = window.tourPackages.filter(p => p.state === state);
    grid.innerHTML = packages.map(pkg => TourCard(pkg)).join('');
    
    setTimeout(() => {
        grid.querySelectorAll('.Hello-card').forEach((el, i) => {
           el.style.transitionDelay = `${i * 50}ms`;
           el.classList.add('visible');
        });
    }, 50);
  }
});

