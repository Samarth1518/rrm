function Button({ label, variant = 'primary', href, onClick, type = 'button', className = '' }) {
  const baseStyles = "inline-flex items-center justify-center transition-all duration-300 w-full sm:w-auto";
  let variantStyles = "";

  if (variant === 'primary') {
    variantStyles = "bg-gradient-to-br from-[#FB923C] to-[#F97316] text-white rounded-xl px-6 py-3 hover:scale-[1.03] shadow-md hover:shadow-lg font-medium";
  } else if (variant === 'outline') {
    variantStyles = "border-2 border-[var(--accent)] text-[var(--accent)] rounded-xl px-6 py-3 hover:bg-gradient-to-br hover:from-[#FB923C] hover:to-[#F97316] hover:text-white font-medium";
  } else if (variant === 'ghost') {
    variantStyles = "text-[var(--accent)] hover:text-[var(--accent-light)] hover:underline p-0 bg-transparent font-medium border-none shadow-none focus:outline-none";
  }

  const finalClass = `${baseStyles} ${variantStyles} ${className}`.trim();

  if (href) {
    return `<a href="${href}" class="${finalClass}">${label}</a>`;
  }
  
  const onClickAttr = onClick ? `onclick="${onClick}"` : '';
  return `<button type="${type}" class="${finalClass}" ${onClickAttr}>${label}</button>`;
}
