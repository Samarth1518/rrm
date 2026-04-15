function CustomPackageForm() {
  return `
    <div class="bg-gray-50 border border-gray-100 p-8 md:p-10 rounded-2xl md:w-full mt-12 mb-12" id="custom-form-container">
      <h3 class="text-2xl font-bold font-heading text-[var(--text-dark)] mb-2">Customize This Package</h3>
      <p class="text-gray-600 mb-8">Tell us your preferences and we'll craft the perfect itinerary.</p>
      
      <form id="Hello-custom-form" onsubmit="handleCustomSubmit(event)">
         <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
            <input type="text" class="Hello-input" required placeholder="John Doe">
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
            <input type="email" class="Hello-input" required placeholder="john@example.com">
          </div>
        </div>
        <div class="mb-6">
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
        <div class="mb-8">
          <label class="block text-sm font-semibold text-gray-700 mb-2">Message *</label>
          <textarea class="Hello-input" rows="4" required placeholder="Mention customized dates, pax count, or special requests..."></textarea>
        </div>
        ${Button({ label: 'Send Enquiry', variant: 'primary', type: 'submit' })}
      </form>

      <div id="custom-success" class="hidden text-center py-8">
        <div class="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
        <h4 class="text-xl font-bold text-gray-800 mb-2">Thank you!</h4>
        <p class="text-gray-600">We'll get back to you within 24 hours.</p>
        <button onclick="resetCustomForm()" class="mt-6 text-[var(--accent)] hover:underline font-medium">Send another enquiry</button>
      </div>
    </div>
  `;
}

