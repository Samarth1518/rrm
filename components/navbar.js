function Navbar() {
  const currentPath = window.location.pathname.split('/').pop() || 'index.html';

  const links = [
    { name: 'Home', href: 'index.html' },
    { name: 'About', href: 'about.html' },
    { name: 'Tour Packages', href: 'south-india.html' },
    { name: 'Super Cabs', href: 'super-cabs.html' },
    { name: 'Contact', href: 'contact.html' }
  ];

  const desktopLinks = links.map(link => {
    const isActive = currentPath === link.href || (currentPath === '' && link.href === 'index.html');
    const activeClass = isActive ? 'text-[var(--primary)] font-bold border-b-2 border-[var(--accent)]' : 'text-gray-600 hover:text-[var(--primary)] hover:border-b-2 hover:border-[var(--accent)] border-b-2 border-transparent';
    return `<a href="${link.href}" class="text-base font-heading pb-1 transition-all ${activeClass}">${link.name}</a>`;
  }).join('');

  const mobileLinks = links.map(link => {
    const isActive = currentPath === link.href || (currentPath === '' && link.href === 'index.html');
    const activeClass = isActive ? 'text-[var(--accent)] font-bold bg-orange-50 border-orange-200' : 'text-gray-700 hover:text-[var(--accent)] bg-white border-gray-100';
    return `<a href="${link.href}" onclick="toggleMobileMenu()" class="block px-6 py-5 text-xl border-b transition-colors ${activeClass}">${link.name}</a>`;
  }).join('');

  return `
    <nav id="site-nav" class="fixed top-0 w-full z-50 transition-all duration-300 bg-white shadow-md border-b border-gray-100 py-3">
      <div class="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
        
        <!-- Logo -->
        <a href="index.html" class="flex flex-col select-none">
          <span class="text-3xl font-bold font-heading tracking-tight text-[var(--primary)] whitespace-nowrap"><span class="text-[var(--accent)]">Hello</span> Holidays</span>
          <span class="text-[0.65rem] uppercase tracking-[0.2em] font-medium text-gray-500 -mt-1 drop-shadow-sm ml-1">South India Travels</span>
        </a>

        <!-- Desktop Links -->
        <div class="hidden lg:flex items-center gap-8">
          ${desktopLinks}
          ${Button({ label: 'Book Now', variant: 'primary', href: 'https://wa.me/919000000000', className: '!py-2 !px-6 text-sm !rounded-full shadow-lg' })}
        </div>

        <!-- Mobile Toggle / Close Button -->
        <button id="mobile-menu-btn" class="lg:hidden text-[var(--primary)] focus:outline-none z-50 p-2 transition-all" onclick="toggleMobileMenu()">
          <svg id="menu-icon" class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          <svg id="close-icon" class="w-8 h-8 hidden" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>

      </div>
    </nav>
    
    <!-- Mobile Menu Overlay -->
    <div id="mobile-menu-overlay" class="fixed inset-0 z-[49] bg-white text-gray-800 pt-24 pb-8 transform -translate-x-full transition-transform duration-300 flex flex-col h-screen overflow-y-auto">
      <div class="flex-grow px-2">
         ${mobileLinks}
      </div>
      <div class="px-6 mt-8">
        ${Button({ label: 'Book Now', variant: 'primary', href: 'https://wa.me/919000000000', className: 'w-full !py-4 text-lg shadow-lg' })}
      </div>
    </div>
  `;
}

