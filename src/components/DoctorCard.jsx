import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SafeImage from './SafeImage';

/**
 * Doctor Card displaying fictional specialist demonstration profiles.
 */
export default function DoctorCard({ doctor, index }) {
  const delay = index * 100;

  return (
    <article
      data-aos="zoom-in"
      data-aos-delay={delay}
      className="group card-hover-elevate flex flex-col overflow-hidden rounded-[14px] bg-white border border-[#E4ECEA]"
    >
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E8F2F8]">
        <SafeImage
          src={doctor.image}
          alt={doctor.alt}
          objectPosition="center top"
          className="img-hover-zoom h-full w-full object-cover"
        />
        <span className="absolute top-3 left-3 rounded-[6px] bg-white/92 backdrop-blur-sm px-2.5 py-1 text-[0.68rem] font-semibold tracking-wide text-[#123B55] border border-[#E4ECEA]">
          Fictional Demo Profile
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <p className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-[#159D96]">
            {doctor.specialty}
          </p>
          <h3 className="mt-1.5 text-[1.15rem] font-bold text-[#123B55]">
            {doctor.name}
          </h3>
          <p className="mt-0.5 text-[0.84rem] font-medium text-[#26343B]/80">
            {doctor.role}
          </p>
          <p className="mt-3 text-[0.88rem] leading-[1.6] text-[#71818A]">
            {doctor.focus}
          </p>
        </div>

        <div className="mt-5 pt-3.5 border-t border-[#E4ECEA] flex items-center justify-between">
          <span className="text-[0.76rem] font-medium text-[#71818A]">
            Illustrative Concept
          </span>
          <a
            href="#contact"
            aria-label={`Enquire regarding ${doctor.specialty} demonstration profile`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] bg-[#F6F9F8] text-[#123B55] group-hover:bg-[#159D96] group-hover:text-white transition-colors duration-300"
          >
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  );
}
