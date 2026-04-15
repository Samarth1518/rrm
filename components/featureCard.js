function FeatureCard({ icon, title, description }) {
  // We use inline SVG for the icon parameter or emoji
  return `
    <div class="Hello-card p-6 text-center hover:-translate-y-2 hover:border-[var(--accent)] border-2 border-transparent transition-all fade-up h-full">
      <div class="w-16 h-16 mx-auto bg-orange-50 rounded-full flex items-center justify-center text-3xl mb-4 text-[var(--accent)] drop-shadow-sm">
        ${icon}
      </div>
      <h3 class="text-xl font-bold font-heading text-[var(--text-dark)] mb-3">${title}</h3>
      <p class="text-[var(--text-light)] text-sm leading-relaxed">${description}</p>
    </div>
  `;
}

