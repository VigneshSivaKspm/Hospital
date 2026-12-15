import React from 'react';
import SafeImage from './SafeImage';

/**
 * Editorial bento grid facility card with subtle bottom gradient overlay.
 */
export default function FacilityCard({ facility, className = '', index = 0 }) {
  const delay = (index % 3) * 100;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={delay}
      className={`group relative overflow-hidden rounded-[16px] bg-[#123B55] border border-[#E4ECEA] ${className}`}
    >
      <SafeImage
        src={facility.image}
        alt={facility.alt}
        className="img-hover-zoom h-full w-full object-cover"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#123B55]/90 via-[#123B55]/35 to-transparent transition-opacity duration-300"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
        <span className="inline-block rounded-[6px] bg-[#159D96]/90 px-2.5 py-0.5 text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-white">
          {facility.tag}
        </span>
        <h3 className="mt-2.5 text-[1.15rem] sm:text-[1.25rem] font-bold !text-white">
          {facility.title}
        </h3>
        <p className="mt-1 text-[0.86rem] leading-[1.55] text-white/85 max-w-md">
          {facility.description}
        </p>
      </div>
    </article>
  );
}
