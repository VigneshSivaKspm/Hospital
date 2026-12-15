import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * Reusable Button component supporting primary, secondary, and light variants.
 * Uses 8-12px corner radius and subtle upward hover elevation.
 */
export default function Button({
  children,
  variant = 'primary',
  href,
  onClick,
  showArrow = false,
  className = '',
  type = 'button',
  ...props
}) {
  const baseClasses =
    'inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-[0.94rem] font-semibold font-[Manrope] rounded-[10px] transition-all duration-300 ease-out cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-[#159D96] focus-visible:outline-offset-2';

  const variantClasses = {
    primary:
      'bg-[#123B55] text-white border border-[#123B55] hover:bg-[#0E2F44] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(18,59,85,0.18)]',
    secondary:
      'bg-transparent text-[#123B55] border border-[#123B55] hover:bg-[#E8F2F8] hover:-translate-y-0.5',
    teal:
      'bg-[#159D96] text-white border border-[#159D96] hover:bg-[#11827C] hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(21,157,150,0.24)]',
    lightOutline:
      'bg-transparent text-white border border-white/60 hover:bg-white/10 hover:border-white hover:-translate-y-0.5',
  };

  const classes = `${baseClasses} ${variantClasses[variant] || variantClasses.primary} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (href) {
    return (
      <a href={href} className={`group ${classes}`} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={`group ${classes}`} {...props}>
      {content}
    </button>
  );
}
