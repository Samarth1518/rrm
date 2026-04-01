function HeroSection({ title, subtitle, bgImage }) {
  return `
    <section class="relative w-full h-[50vh] sm:h-[60vh] flex items-center justify-center overflow-hidden bg-navy-gradient">
      <!-- Dark overlay -->
      <div class="absolute inset-0 bg-[#0F172A] opacity-60 z-10"></div>
      
      <!-- Background Image with Parallax & Fallback -->
      <div class="absolute inset-0 z-0 overflow-hidden bg-gray-200">
        <img src="${bgImage}" alt="${title}" class="parallax-bg absolute inset-0 w-full h-full object-cover" 
             loading="eager" data-speed="0.2"
             onerror="this.src='https://loremflickr.com/1600/900/nature'; this.parentElement.classList.add('bg-travel-gradient');">
      </div>

      <div class="relative z-20 text-center px-4 max-w-4xl mx-auto fade-up">
        <h1 class="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-white mb-4 drop-shadow-md">
          ${title}
        </h1>
        ${subtitle ? `<p class="text-base md:text-xl text-gray-200 drop-shadow-sm font-medium tracking-wide">${subtitle}</p>` : ''}
      </div>
    </section>
  `;
}
