function StatCounter({ target, label, prefix = '', suffix = '+' }) {
  return `
    <div class="stat-counter text-center p-6 fade-up">
      <div class="text-4xl md:text-5xl font-bold text-[var(--accent)] font-heading mb-2">
        ${prefix}<span class="stat-number" data-target="${target}">0</span>${suffix}
      </div>
      <div class="text-[var(--white)] opacity-90 font-medium uppercase tracking-wider text-sm md:text-base">${label}</div>
    </div>
  `;
}
