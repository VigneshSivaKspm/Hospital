import React from 'react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import SafeImage from '../components/SafeImage';

/**
 * SECTION 15 — FINAL CALL TO ACTION
 * Deep navy editorial section with subtle medical geometry and balanced visual composition.
 */
export default function CTA() {
  return (
    <section id="cta" className="relative overflow-hidden bg-[#123B55] py-16 sm:py-20 lg:py-24">
      {/* Subtle abstract medical-inspired SVG line pattern */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
        viewBox="0 0 1200 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <circle cx="140" cy="110" r="220" stroke="#7CE0DA" strokeWidth="1.5" />
        <circle cx="140" cy="110" r="145" stroke="#FFFFFF" strokeWidth="1" />
        <path
          d="M0 360H260L315 290L365 415L420 265L468 360H1200"
          stroke="#159D96"
          strokeWidth="2"
        />
      </svg>

      <div className="container-aurelia relative z-10">
        <div
          data-aos="zoom-in"
          className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12 rounded-[22px] border border-white/12 bg-white/[0.03] p-6 sm:p-10 lg:p-12"
        >
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="COMPASSIONATE HEALTHCARE CONCEPT"
              title="Your Health Deserves Thoughtful Care."
              description="Explore a healthcare experience built around expertise, compassion and a commitment to well-being."
              light
            />

            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <Button href="#departments" variant="teal" showArrow className="w-full sm:w-auto">
                Explore Departments
              </Button>
              <Button href="#contact" variant="lightOutline" className="w-full sm:w-auto">
                Contact Information
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="media-frame aspect-[4/3] rounded-[18px] border border-white/15 shadow-[0_18px_40px_rgba(0,0,0,0.22)]">
              <SafeImage
                src="/images/cta-hospital.jpg"
                alt="Sunlit modern hospital facade and peaceful courtyard garden"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
