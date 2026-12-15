import React from 'react';

/**
 * LEO Hospital brand lockup: official Legendary One logo + business name.
 */
export default function Logo({ variant = 'default', showDescriptor = true }) {
  const isLight = variant === 'light';

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-[#159D96] rounded-lg"
      aria-label="LEO Hospital — Return to top"
    >
      <img
        src="/logo.png"
        alt="LEO Hospital logo"
        width="1938"
        height="1938"
        className="h-12 w-12 sm:h-14 sm:w-14 shrink-0 object-contain transition-transform duration-300 group-hover:scale-[1.03]"
      />

      <span className="flex flex-col leading-none">
        <span
          className={`font-[Manrope] text-[1.15rem] sm:text-[1.3rem] font-extrabold tracking-[0.06em] ${
            isLight ? 'text-white' : 'text-[#123B55]'
          }`}
        >
          LEO HOSPITAL
        </span>
        {showDescriptor && (
          <span
            className={`mt-1 font-[Manrope] text-[0.62rem] sm:text-[0.66rem] font-semibold tracking-[0.16em] uppercase ${
              isLight ? 'text-[#A8D8D5]' : 'text-[#159D96]'
            }`}
          >
            MULTISPECIALITY HOSPITAL
          </span>
        )}
      </span>
    </a>
  );
}
