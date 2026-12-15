import React from 'react';

/**
 * Custom geometric brand logo for Aurelia Care Multispeciality Hospital.
 * Combines a protective shield silhouette with a balanced medical cross.
 */
export default function Logo({ variant = 'default', showDescriptor = true }) {
  const isLight = variant === 'light';

  return (
    <a
      href="#home"
      className="inline-flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-[#159D96] rounded-lg"
      aria-label="Aurelia Care Multispeciality Hospital — Return to top"
    >
      <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
        <svg
          viewBox="0 0 48 48"
          className="h-11 w-11 transition-transform duration-300 group-hover:scale-[1.03]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M24 3C33.8 3 41 7.2 41 17.5C41 30.4 32.5 39.6 24 44.5C15.5 39.6 7 30.4 7 17.5C7 7.2 14.2 3 24 3Z"
            fill={isLight ? '#174A6B' : '#123B55'}
          />
          <path
            d="M24 6.8C31.5 6.8 37.2 10.1 37.2 17.8C37.2 28.2 30.4 35.8 24 39.9C17.6 35.8 10.8 28.2 10.8 17.8C10.8 10.1 16.5 6.8 24 6.8Z"
            stroke="#159D96"
            strokeWidth="1.6"
          />
          <rect x="21.4" y="14" width="5.2" height="17" rx="1.6" fill="#FFFFFF" />
          <rect x="15.5" y="19.9" width="17" height="5.2" rx="1.6" fill="#159D96" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`font-[Manrope] text-[1.05rem] sm:text-[1.15rem] font-extrabold tracking-[0.06em] ${
            isLight ? 'text-white' : 'text-[#123B55]'
          }`}
        >
          AURELIA CARE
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
