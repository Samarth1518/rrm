function ContactForm() {
  return `
    <div class="bg-white p-8 md:p-10 rounded-2xl shadow-lg fade-up" id="contact-form-container">
      <h3 class="text-2xl font-bold font-heading text-[var(--text-dark)] mb-6">Send Us A Message</h3>
      <form id="Hello-contact-form" onsubmit="handleContactSubmit(event)">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
            <input type="text" id="contact-name" class="Hello-input" required placeholder="John Doe">
          </div>
          <div>
            <label class="block text-sm font-semibold text-gray-700 mb-2">Email Address *</label>
            <input type="email" id="contact-email" class="Hello-input" required placeholder="john@example.com">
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
          <label class="block text-sm font-semibold text-gray-700 mb-2">Your Message *</label>
          <textarea id="contact-message" class="Hello-input" rows="4" required placeholder="Tell us about your travel plans..."></textarea>
        </div>
        ${Button({ label: 'Send Message', variant: 'primary', type: 'submit', className: 'w-full !text-lg' })}
      </form>

      <div id="contact-success" class="hidden text-center py-8">
        <div class="w-16 h-16 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
        <h4 class="text-xl font-bold text-gray-800 mb-2">Message sent!</h4>
        <p class="text-gray-600">We'll respond within 24 hours.</p>
        <button onclick="resetContactForm()" class="mt-6 text-[var(--accent)] hover:underline font-medium">Send another message</button>
      </div>
    </div>
  `;
}

