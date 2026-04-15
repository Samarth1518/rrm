const TourCard = (pkg) => {
  return `
    <div class="Hello-card group flex-shrink-0 w-80 md:w-full fade-up ${pkg.themeClass || 'bg-dest-vibrant'}">
      <div class="relative h-56 overflow-hidden">
        <img src="${pkg.image}" 
             alt="${pkg.title}" 
             class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
             onerror="this.src='https://loremflickr.com/800/600/${pkg.title.replace(/\s+/g, '_').toLowerCase()}'; this.parentElement.classList.add('${pkg.themeClass || 'bg-dest-vibrant'}');">
        <div class="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-[var(--primary)] uppercase tracking-wider shadow-sm">
          ${pkg.duration}
        </div>
        <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div class="p-6">
        <div class="flex justify-between items-start mb-2">
          <h3 class="text-xl font-bold font-heading text-[var(--primary)] group-hover:text-[var(--accent)] transition-colors">${pkg.title}</h3>
          <span class="text-sm font-bold text-[var(--accent)]">₹${pkg.price.toLocaleString()}</span>
        </div>
        <p class="text-[var(--text-light)] text-sm mb-6 line-clamp-2">${pkg.tagline}</p>
        <div class="flex items-center justify-between mt-auto">
          <a href="package-detail.html?id=${pkg.id || pkg.slug}" class="text-[var(--primary)] font-bold text-sm flex items-center gap-2 group/link">
            View Details 
            <span class="transition-transform group-hover/link:translate-x-1">→</span>
          </a>
          <button onclick="openBookingModal('${pkg.title}')" class="bg-[var(--primary)] text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-[var(--text-dark)] transition-all shadow-md active:scale-95">
            Book Now
          </button>
        </div>
      </div>
    </div>
  `;
};

if (typeof window !== 'undefined') {
  window.TourCard = TourCard;
}

