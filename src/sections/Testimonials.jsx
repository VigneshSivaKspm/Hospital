import React from 'react';
import SectionHeading from '../components/SectionHeading';
import TestimonialCard from '../components/TestimonialCard';
import { testimonials } from '../data/testimonials';

/**
 * SECTION 13 — PATIENT TESTIMONIALS
 * Soft blue background with three sample demonstration testimonials.
 */
export default function Testimonials() {
  return (
    <section id="testimonials" className="section-pad bg-[#E8F2F8]">
      <div className="container-aurelia">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="PATIENT EXPERIENCES"
            title="Care That Makes a Difference."
          />
          <p className="text-[0.82rem] text-[#71818A] md:max-w-[300px] md:text-right">
            Fictional demonstration testimonials for design presentation — not
            verified patient reviews.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <TestimonialCard key={item.id} testimonial={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
