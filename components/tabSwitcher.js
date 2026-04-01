function TabSwitcher({ tabs, activeTab }) {
  const tabsList = tabs.map(tab => {
    const isActive = tab.id === activeTab;
    const activeClass = isActive 
        ? 'bg-[var(--accent)] text-white shadow-md font-bold' 
        : 'bg-white text-gray-600 hover:bg-orange-50 hover:text-[var(--accent)]';
    
    return `<button class="px-6 py-3 rounded-xl transition-all duration-300 font-medium whitespace-nowrap ${activeClass}" onclick="switchTab('${tab.id}')">${tab.label}</button>`;
  }).join('');

  return `
    <div class="flex flex-wrap justify-center gap-3 mb-10 overflow-x-auto pb-4 no-scrollbar fade-up" style="-webkit-overflow-scrolling: touch;">
      ${tabsList}
    </div>
  `;
}
