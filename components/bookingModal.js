function BookingModal() {
  return `
    <div id="booking-modal-overlay" class="fixed inset-0 bg-black/60 backdrop-blur-sm z-[9990] flex items-center justify-center p-4 transition-all duration-300 opacity-0 pointer-events-none" onclick="if(event.target === this) closeBookingModal()">
      <div id="booking-modal-content" class="bg-white w-full max-w-2xl rounded-2xl shadow-2xl relative transition-all duration-300 scale-90 max-h-[90vh] overflow-y-auto">
        <!-- Close Button -->
        <button onclick="closeBookingModal()" class="absolute top-4 right-4 w-10 h-10 flex items-center justify-center rounded-full bg-gray-100/50 hover:bg-gray-200 text-gray-800 transition-colors z-10" aria-label="Close modal">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6L6 18M6 6l12 12"></path></svg>
        </button>

        <div class="p-8 md:p-10" id="booking-modal-form-container">
          <h3 class="text-2xl font-bold font-heading text-[var(--text-dark)] mb-2">Book Your Cab</h3>
          <p class="text-gray-600 mb-8 pb-4 border-b border-gray-100">Fill details and our team will confirm availability instantly.</p>
          
          <form id="Hello-booking-form" onsubmit="handleBookingSubmit(event)">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
                <input type="text" class="Hello-input" required placeholder="John Doe">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Phone Number *</label>
                <div class="flex gap-2">
                  <select name="country-code" class="Hello-input Hello-select w-28 bg-white border-gray-200 text-sm">
                    <option value="+91" selected>🇮🇳 +91</option>
                    <option value="+1">🇺🇸 +1</option>
                    <option value="+44">🇬🇧 +44</option>
                    <option value="+971">🇦🇪 +971</option>
                    <option value="+974">🇶🇦 +974</option>
                    <option value="+968">🇴🇲 +968</option>
                    <option value="+966">🇸🇦 +966</option>
                  </select>
                  <input type="tel" name="phone" class="Hello-input flex-1" required 
                         placeholder="10-digit number" 
                         maxlength="10" 
                         oninput="this.value = this.value.replace(/[^0-9]/g, '')">
                </div>
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Pickup Location *</label>
                <input type="text" class="Hello-input" required placeholder="City or Address">
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Drop Location *</label>
                <input type="text" class="Hello-input" required placeholder="Destination or Airport">
              </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Travel Date *</label>
                <input type="date" class="Hello-input" required>
              </div>
              <div>
                <label class="block text-sm font-semibold text-gray-700 mb-2">Pickup Time *</label>
                <input type="time" class="Hello-input" required>
              </div>
            </div>

            <div class="flex gap-4">
              <button type="button" onclick="closeBookingModal()" class="flex-1 py-3 px-6 rounded-xl border border-gray-300 font-medium text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
              ${Button({ label: 'Confirm Booking', variant: 'primary', type: 'submit', className: 'flex-1' })}
            </div>
          </form>
        </div>

        <div id="booking-success" class="hidden p-12 text-center h-full flex-col justify-center min-h-[400px]">
          <div class="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">✓</div>
          <h4 class="text-2xl font-bold font-heading text-gray-800 mb-3">Booking request sent!</h4>
          <p class="text-lg text-gray-600 mb-8">We'll call you shortly to confirm details.</p>
          ${Button({ label: 'Done', variant: 'outline', onClick: 'closeBookingModal()' })}
        </div>
      </div>
    </div>
  `;
}

