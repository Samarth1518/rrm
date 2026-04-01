document.addEventListener('DOMContentLoaded', () => {
  // --- Hero Slider Logic (5 Nature-Themed South India Images) ---
  const heroImages = [
    'https://images.unsplash.com/photo-1593693428517-aa63c2242136?auto=format&fit=crop&w=1600&q=80', // Alleppey Backwaters
    'https://images.unsplash.com/photo-1543731068-7e0f5beff43a?auto=format&fit=crop&w=1600&q=80', // Munnar Hills
    'https://images.unsplash.com/photo-1581403061614-b816002c9183?auto=format&fit=crop&w=1600&q=80', // Hampi Rocks
    'https://images.unsplash.com/photo-1549487961-46bbced9ea96?auto=format&fit=crop&w=1600&q=80', // Wayanad Forest
    'https://images.unsplash.com/photo-1582510003544-4d00b7d74220?auto=format&fit=crop&w=1600&q=80'  // Tamil Nadu View
  ];

  const heroLayers = document.getElementById('hero-layers');
  const heroDots = document.getElementById('hero-dots');
  let currentSlide = 0;
  let layers = [];

  if (heroLayers && heroDots) {
    heroLayers.innerHTML = '';
    heroImages.forEach((src, i) => {
      const img = document.createElement('img');
      img.src = src;
      img.className = `absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${i === 0 ? 'opacity-100' : 'opacity-0'}`;
      
      // Error handling via imgReliability.js & Inline fallback
      img.onerror = () => {
        img.src = `https://loremflickr.com/1600/900/nature_${i}`;
        img.parentElement.classList.add('bg-navy-gradient');
      };
      
      heroLayers.appendChild(img);
      layers.push(img);
    });

    heroDots.innerHTML = heroImages.map((_, i) => `
      <button class="w-3 h-3 rounded-full transition-all ${i === 0 ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}" 
              onclick="setHeroSlide(${i})"></button>
    `).join('');

    window.setHeroSlide = function(index) {
      if (index === currentSlide) return;
      if (!layers[currentSlide] || !layers[index]) return;
      
      layers[currentSlide].style.opacity = '0';
      layers[index].style.opacity = '1';
      currentSlide = index;
      Array.from(heroDots.children).forEach((dot, i) => {
        dot.className = `w-3 h-3 rounded-full transition-all ${i === currentSlide ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/80'}`;
      });
    };

    let sliderInterval = setInterval(() => {
      setHeroSlide((currentSlide + 1) % heroImages.length);
    }, 5000);

    const originalSetHeroSlide = window.setHeroSlide;
    window.setHeroSlide = function(index) {
      clearInterval(sliderInterval);
      originalSetHeroSlide(index);
      sliderInterval = setInterval(() => {
        setHeroSlide((currentSlide + 1) % heroImages.length);
      }, 5000);
    };
  }

  // --- Inject Tour Cards Data ---
  const tourGrid = document.getElementById('featured-tours-grid');
  if (tourGrid && window.tourPackages) {
    tourGrid.innerHTML = window.tourPackages.slice(0, 6).map(pkg => TourCard(pkg)).join('');
  }

  // --- Inject Feature Cards ---
  const featuresGrid = document.getElementById('features-grid');
  if (featuresGrid) {
    const features = [
      { icon: '🗺️', title: 'Curated Trails', description: 'Hand-picked destinations that offer authentic local experiences.' },
      { icon: '🚗', title: 'Premium Cabs', description: 'Clean, AC vehicles with professional and punctual drivers.' },
      { icon: '💎', title: 'Best Value', description: 'Premium experiences at competitive, transparent prices.' },
      { icon: '⚓', title: 'Local Expertise', description: 'Years of exploring the southern peninsula at your service.' }
    ];
    featuresGrid.innerHTML = features.map(f => FeatureCard(f)).join('');
  }

  // --- Testimonial Logic ---
  const testimonialContainer = document.getElementById('testimonial-container');
  const testimonialDots = document.getElementById('testimonial-dots');
  if (testimonialContainer && testimonialDots) {
    const testimonials = [
       { name: 'Arjun Nair', city: 'Kochi', quote: 'The attention to detail was amazing. Every resort and cab was exactly as promised.', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200', stars: 5 },
       { name: 'Sarah Thompson', city: 'London', quote: 'A seamless way to explore the beauty of Munnar and Alleppey. High-quality service!', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200', stars: 5 },
       { name: 'Meera Rai', city: 'Bangalore', quote: 'Our driver was so polite and knew all the best local spots for coffee. Truly exceptional.', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&h=200', stars: 5 }
    ];

    let currentTestimonial = 0;
    function renderTestimonials() {
      testimonialContainer.innerHTML = testimonials.map((t, i) => TestimonialCard({ ...t, isActive: i === currentTestimonial })).join('');
      testimonialDots.innerHTML = testimonials.map((_, i) => `<button class="w-3 h-3 rounded-full transition-all ${i === currentTestimonial ? 'bg-[var(--accent)] scale-125' : 'bg-gray-300 hover:bg-gray-400'}" onclick="setTestimonial(${i})"></button>`).join('');
    }

    window.setTestimonial = function(index) {
       currentTestimonial = index;
       renderTestimonials();
    };

    renderTestimonials();
    setInterval(() => {
       setTestimonial((currentTestimonial + 1) % testimonials.length);
    }, 6000);
  }

  // --- Final Visibility Trigger ---
  if (typeof initScrollAnimations === 'function') {
    initScrollAnimations();
    setTimeout(() => {
      document.querySelectorAll('.fade-up:not(.visible)').forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
          el.classList.add('visible');
        }
      });
    }, 200);
  }
});
