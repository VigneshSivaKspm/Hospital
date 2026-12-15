import React from 'react';

/**
 * Consistent section heading block with eyebrow label, title, and optional description.
 */
export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  light = false,
  className = '',
}) {
  const isCenter = align === 'center';

  return (
    <div
      className={`${isCenter ? 'mx-auto text-center max-w-2xl' : 'max-w-2xl'} ${className}`}
    >
      {eyebrow && (
        <span
          className={`eyebrow-label ${isCenter ? 'justify-center' : ''} ${
            light ? '!text-[#7CE0DA]' : ''
          }`}
        >
          <span
            className={`inline-block h-[2px] w-5 rounded-full ${
              light ? 'bg-[#7CE0DA]' : 'bg-[#159D96]'
            }`}
            aria-hidden="true"
          />
          {eyebrow}
        </span>
      )}
      <h2
        className={`section-display-title mt-3 ${
          light ? '!text-white' : 'text-[#123B55]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-[1rem] sm:text-[1.05rem] leading-[1.7] ${
            light ? 'text-white/80' : 'text-[#71818A]'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}
