function CabCard({ name, seats, type, description, price, image }) {
  return `
    <div class="Hello-card flex flex-col h-full bg-white">
      <div class="relative h-48 overflow-hidden bg-gray-100">
        <img src="${image}" alt="${name}" class="w-full h-full object-cover" 
             loading="lazy"
             onerror="this.src='https://loremflickr.com/800/600/car,taxi'; this.parentElement.classList.add('bg-navy-gradient');">
        <div class="absolute top-3 right-3 bg-white/90 backdrop-blur-sm text-[var(--primary)] text-xs font-bold px-2 py-1 rounded-full shadow-sm">
          ${seats} Seats
        </div>
      </div>
      <div class="p-5 flex flex-col flex-grow">
        <div class="flex justify-between items-start mb-2 text-sm text-[var(--accent)] font-semibold uppercase tracking-wider">
          <span>${type}</span>
          <span>${price}</span>
        </div>
        <h3 class="text-xl font-bold text-[var(--text-dark)] font-heading mb-3">${name}</h3>
        <p class="text-[var(--text-light)] text-sm mb-6 line-clamp-2">${description}</p>
        <div class="mt-auto">
          <button onclick="openBookingModal()" class="w-full py-3 bg-[var(--primary)] text-white rounded-xl font-bold hover:bg-slate-800 transition-colors shadow-sm">
            Book Cab
          </button>
        </div>
      </div>
    </div>
  `;
}

