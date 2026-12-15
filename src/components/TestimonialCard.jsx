import React from 'react';

/**
 * Editorial testimonial panel clearly labelled as fictional demonstration content.
 */
export default function TestimonialCard({ testimonial, index }) {
  const delay = index * 100;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={delay}
      className="card-hover-elevate flex flex-col justify-between rounded-[16px] bg-white p-7 sm:p-8 border border-[#D4E6F0]"
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <span
            className="font-[Manrope] text-5xl leading-none font-extrabold text-[#159D96]/35 select-none"
            aria-hidden="true"
          >
            “
          </span>
          <span className="rounded-[6px] bg-[#F6F9F8] border border-[#E4ECEA] px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-[0.08em] text-[#71818A]">
            Fictional Demo
          </span>
        </div>

        <blockquote className="mt-3 text-[1.02rem] leading-[1.72] text-[#26343B]">
          “{testimonial.quote}”
        </blockquote>
      </div>

      <footer className="mt-6 pt-4 border-t border-[#E4ECEA]">
        <p className="font-[Manrope] text-[0.95rem] font-bold text-[#123B55]">
          {testimonial.author}
        </p>
        <p className="mt-0.5 text-[0.82rem] font-medium text-[#159D96]">
          {testimonial.context}
        </p>
      </footer>
    </article>
  );
}
