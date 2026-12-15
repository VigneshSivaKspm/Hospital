import React from 'react';
import { Stethoscope, ShieldPlus, ScanLine, HeartHandshake } from 'lucide-react';

const metrics = [
  {
    value: '15+',
    label: 'Medical Specialities',
    sublabel: 'Illustrative concept',
    icon: Stethoscope,
  },
  {
    value: '24/7',
    label: 'Emergency Support',
    sublabel: 'Care availability model',
    icon: ShieldPlus,
  },
  {
    value: 'Modern',
    label: 'Diagnostic Facilities',
    sublabel: 'Contemporary infrastructure',
    icon: ScanLine,
  },
  {
    value: 'Patient First',
    label: 'Care Philosophy',
    sublabel: 'Human-centred approach',
    icon: HeartHandshake,
  },
];

/**
 * SECTION 04 — TRUST AND HOSPITAL HIGHLIGHTS
 * Four-column horizontal statistics strip directly below the hero.
 */
export default function Statistics() {
  return (
    <section
      id="highlights"
      aria-label="Hospital Concept Highlights"
      className="bg-white border-y border-[#E4ECEA]"
    >
      <div className="container-aurelia py-10 sm:py-12">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#E4ECEA]">
          {metrics.map((metric, idx) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                data-aos="fade-up"
                data-aos-delay={idx * 100}
                className="flex items-start gap-4 lg:px-7 first:lg:pl-0 last:lg:pr-0"
              >
                <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[#DDF3ED] text-[#159D96]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-[Manrope] text-[1.65rem] sm:text-[1.85rem] font-extrabold leading-none text-[#123B55]">
                    {metric.value}
                  </p>
                  <p className="mt-1.5 font-[Manrope] text-[0.94rem] font-semibold text-[#26343B]">
                    {metric.label}
                  </p>
                  <p className="mt-0.5 text-[0.76rem] text-[#71818A]">
                    {metric.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        <p className="mt-6 text-center text-[0.76rem] text-[#71818A]">
          Illustrative demonstration statements — presented for healthcare website
          showcase purposes only, not verified hospital performance claims.
        </p>
      </div>
    </section>
  );
}
