// detail-init.js — Tour Package Detail Page Logic
// Fixes race condition: waits for tourPackages data before rendering

function initDetailPage() {
  const params = new URLSearchParams(window.location.search);
  let packageId = (params.get('id') || '').trim();

  // Support path-based fallback e.g. /package-detail/coorg-3n4d, /package-detail.html/coorg-3n4d, /package-detail
  if (!packageId) {
    const pathParts = window.location.pathname.split('/').filter(Boolean);
    const lastPart = pathParts[pathParts.length - 1] || '';
    const potentialAsPath = lastPart.replace(/\.html$/i, '');

    const routeMatch = window.location.pathname.match(/package-detail(?:\.html)?\/?([^\/\?#]*)/i);
    if (routeMatch && routeMatch[1]) {
      packageId = routeMatch[1].trim();
    } else if (potentialAsPath && potentialAsPath.toLowerCase() !== 'package-detail') {
      packageId = potentialAsPath;
    }
  }

  console.debug('[detail-init] packageId', packageId);
  console.debug('[detail-init] tourPackages loaded', Array.isArray(window.tourPackages), window.tourPackages && window.tourPackages.length);

  // Safety: if no id or no data, show error instead of redirect
  if (!packageId || !Array.isArray(window.tourPackages) || window.tourPackages.length === 0) {
    document.body.innerHTML = '<div style="display:flex; align-items:center; justify-content:center; height:100vh; font-size:24px;">Package not found or data loading failed. Use URL ?id=PACKAGE_ID</div>';
    return;
  }

  const pkg = window.tourPackages.find(p =>
    p.id === packageId ||
    p.slug === packageId ||
    p.id === packageId.toLowerCase() ||
    (p.slug && p.slug.toLowerCase() === packageId.toLowerCase())
  );

  if (!pkg) {
    const knownIds = window.tourPackages.map(p => p.id || p.slug).filter(Boolean).join(', ');
    document.body.innerHTML = `<div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100vh; font-size:24px; gap:16px;">Package not found: ${packageId}.<br>Available IDs: ${knownIds}</div>`;
    return;
  }

  // Set page title dynamically
  document.title = `${pkg.title} | Hello Holidays`;

  // Inject Hero
  const heroRoot = document.getElementById('detail-hero-root');
  if (heroRoot && typeof HeroSection === 'function') {
    heroRoot.innerHTML = HeroSection({
      title: pkg.title,
      subtitle: pkg.tagline,
      bgImage: pkg.heroImage
    });
  }

  // --- Duration Tabs & Itinerary ---
  const durationBtns = document.getElementById('duration-tabs');
  const itineraryRoot = document.getElementById('itinerary-content');
  const availableDurations = Object.keys(pkg.itinerary);
  let activeDuration = availableDurations[0];

  function renderTabs() {
    if (!durationBtns) return;
    durationBtns.innerHTML = availableDurations.map(dur => {
      const isActive = dur === activeDuration;
      return `<button class="px-6 py-2 rounded-full font-medium transition-colors border ${isActive ? 'bg-[var(--accent)] text-white border-[var(--accent)] shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-[var(--accent)] hover:text-[var(--accent)]'}" onclick="window.setDuration('${dur}')">${dur}</button>`;
    }).join('');
  }

  function renderItinerary() {
    if (!itineraryRoot) return;
    const days = pkg.itinerary[activeDuration];
    itineraryRoot.innerHTML = days.map(d => `
      <div class="mb-6 fade-up visible">
        <div class="flex items-start gap-4">
          <div class="w-12 h-12 rounded-full bg-orange-50 text-[var(--accent)] flex items-center justify-center font-bold flex-shrink-0 drop-shadow-sm border border-orange-100">
            D${d.day}
          </div>
          <div class="bg-white p-5 rounded-xl border border-gray-100 shadow-sm flex-grow">
            <h4 class="text-lg font-bold font-heading text-[var(--primary)] mb-2">${d.title}</h4>
            <p class="text-[var(--text-light)] text-sm">${d.desc}</p>
          </div>
        </div>
      </div>
    `).join('');
    renderTabs();
  }

  window.setDuration = function(duration) {
    if (activeDuration === duration) return;
    activeDuration = duration;
    itineraryRoot.innerHTML = '<div class="h-40 flex items-center justify-center"><div class="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--accent)]"></div></div>';
    setTimeout(renderItinerary, 200);
  };

  renderItinerary();

  // --- Inclusions ---
  const incRoot = document.getElementById('pkg-inclusions');
  if (incRoot && pkg.inclusions) {
    incRoot.innerHTML = pkg.inclusions.map(i =>
      `<li class="flex items-center gap-3 text-gray-700"><span class="w-6 h-6 rounded-full bg-green-100 text-green-600 flex items-center justify-center text-sm flex-shrink-0">✓</span>${i}</li>`
    ).join('');
  }

  // --- Exclusions ---
  const excRoot = document.getElementById('pkg-exclusions');
  if (excRoot && pkg.exclusions) {
    excRoot.innerHTML = pkg.exclusions.map(i =>
      `<li class="flex items-center gap-3 text-gray-700"><span class="w-6 h-6 rounded-full bg-red-100 text-red-600 flex items-center justify-center text-sm flex-shrink-0">✕</span>${i}</li>`
    ).join('');
  }

  // --- What to Carry ---
  const carryRoot = document.getElementById('pkg-carry');
  if (carryRoot && pkg.whatToCarry) {
    carryRoot.innerHTML = pkg.whatToCarry.map(i =>
      `<li class="flex items-center gap-3 text-blue-900"><span class="w-6 h-6 rounded-full bg-blue-200 text-blue-700 flex items-center justify-center text-sm flex-shrink-0">✓</span>${i}</li>`
    ).join('');
  }

  // --- What NOT to Carry ---
  const notCarryRoot = document.getElementById('pkg-not-carry');
  if (notCarryRoot && pkg.whatNotToCarry) {
    notCarryRoot.innerHTML = pkg.whatNotToCarry.map(i =>
      `<li class="flex items-center gap-3 text-gray-700"><span class="w-6 h-6 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center text-sm flex-shrink-0">✕</span>${i}</li>`
    ).join('');
  }

  // --- Inject Booking Form ---
  const formRoot = document.getElementById('custom-form-root');
  if (formRoot && typeof CustomPackageForm === 'function') {
    formRoot.innerHTML = CustomPackageForm();
  }

  // --- Inject Contact CTA Button ---
  const ctaRoot = document.getElementById('contact-cta');
  if (ctaRoot && typeof Button === 'function') {
    ctaRoot.innerHTML = Button({
      label: 'Or chat on WhatsApp',
      variant: 'outline',
      href: 'https://wa.me/919000000000',
      className: '!border-white !text-white hover:!bg-white hover:!text-[var(--primary)]'
    });
  }
}

// --- Race Condition Fix ---
// Poll for tourPackages to be available before initializing
document.addEventListener('DOMContentLoaded', () => {
  if (window.tourPackages) {
    initDetailPage();
  } else {
    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      if (window.tourPackages) {
        clearInterval(interval);
        initDetailPage();
      } else if (attempts > 100) { // wait longer, 5 seconds
        clearInterval(interval);
        document.body.innerHTML = '<div style="display:flex; align-items:center; justify-content:center; height:100vh; font-size:24px;">Failed to load package data.</div>';
      }
    }, 50);
  }
});

