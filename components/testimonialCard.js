function TestimonialCard({ name, city, quote, image, stars = 5, isActive = false }) {
  const activeClass = isActive ? 'opacity-100 scale-100' : 'opacity-0 scale-95 absolute pointer-events-none';

  return `
    <div class="testimonial-card flex-shrink-0 w-full transition-all duration-700 ${activeClass}">
      <div class="bg-white rounded-3xl p-8 md:p-12 relative overflow-hidden border border-gray-100 shadow-soft min-h-[350px] flex flex-col justify-center">
        <!-- Quote Icon Decor -->
        <div class="absolute top-6 left-6 text-orange-50 pointer-events-none transform -rotate-12 translate-y-[-10px]">
          <svg width="80" height="80" viewBox="0 0 24 24" fill="currentColor"><path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017V14C19.017 11.7909 17.2261 10 15.017 10H14.017V8H15.017C18.3307 8 21.017 10.6863 21.017 14V21H14.017ZM3 21L3 18C3 16.8954 3.89543 16 5 16H8V14C8 11.7909 6.20914 10 4 10H3V8H4C7.31371 8 10 10.6863 10 14V21H3Z"></path></svg>
        </div>
        
        <div class="relative z-10">
          <div class="mb-6 flex gap-1">
            ${Array(5).fill(0).map((_, i) => `
              <svg class="w-5 h-5 ${i < stars ? 'text-yellow-400' : 'text-gray-300'}" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path>
              </svg>
            `).join('')}
          </div>
          
          <p class="text-xl md:text-2xl italic leading-relaxed text-gray-700 mb-8">"${quote}"</p>
          
          <div class="flex items-center gap-4">
            <div class="w-14 h-14 rounded-full border-2 border-white shadow-md overflow-hidden bg-gray-100">
               <img src="${image}" alt="${name}" class="w-full h-full object-cover" onerror="this.src='https://loremflickr.com/100/100/user_silhouette'">
            </div>
            <div>
              <h5 class="font-bold text-gray-800 text-lg">${name}</h5>
              <p class="text-sm text-gray-500">${city}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
