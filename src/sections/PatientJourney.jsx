import React from 'react';
import { PhoneCall, MessageSquareHeart, ClipboardCheck, HeartPulse } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';

const steps = [
  {
    number: '01',
    title: 'Connect',
    description:
      'Reach out to understand the appropriate department or consultation pathway.',
    icon: PhoneCall,
    bgClass: 'bg-[#F6F9F8]',
  },
  {
    number: '02',
    title: 'Consultation',
    description:
      'Discuss your healthcare concerns with an appropriate medical professional.',
    icon: MessageSquareHeart,
    bgClass: 'bg-[#E8F2F8]',
  },
  {
    number: '03',
    title: 'Evaluation',
    description:
      'Complete relevant medical evaluations as advised by the treating professional.',
    icon: ClipboardCheck,
    bgClass: 'bg-[#F6F9F8]',
  },
  {
    number: '04',
    title: 'Ongoing Care',
    description:
      'Receive guidance and follow-up support based on your individual care needs.',
    icon: HeartPulse,
    bgClass: 'bg-[#DDF3ED]/65',
  },
];

/**
 * SECTION 10 — PATIENT JOURNEY / HOW IT WORKS
 * Four numbered steps with horizontal connecting line on desktop and vertical timeline on mobile.
 */
export default function PatientJourney() {
  return (
    <section id="patient-journey" className="section-pad bg-white">
      <div className="container-aurelia">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="YOUR CARE JOURNEY"
            title="A More Reassuring Healthcare Experience."
          />
          <p className="text-[0.82rem] text-[#71818A] md:max-w-[300px] md:text-right">
            Illustrative patient journey concept — not an actual booking or
            clinical treatment workflow.
          </p>
        </div>

        {/* Steps Timeline */}
        <div className="relative mt-14">
          {/* Desktop horizontal connecting line */}
          <div
            className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-[#E4ECEA]"
            aria-hidden="true"
          />
          {/* Mobile vertical timeline line */}
          <div
            className="lg:hidden absolute top-8 bottom-8 left-7 w-[2px] bg-[#E4ECEA]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <article
                  key={step.number}
                  data-aos="fade-up"
                  data-aos-delay={index * 100}
                  className="relative pl-16 lg:pl-0"
                >
                  {/* Step Node Icon */}
                  <div className="absolute left-0 top-1 lg:static lg:mb-6 flex items-center lg:justify-start">
                    <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-[14px] bg-white border-2 border-[#159D96] text-[#123B55] shadow-[0_6px_18px_rgba(18,59,85,0.08)]">
                      <Icon className="h-5 w-5 text-[#159D96]" aria-hidden="true" />
                    </span>
                  </div>

                  {/* Step Content Card */}
                  <div
                    className={`rounded-[14px] ${step.bgClass} border border-[#E4ECEA] p-6 h-full`}
                  >
                    <span className="font-[Manrope] text-[0.82rem] font-extrabold tracking-[0.14em] text-[#159D96]">
                      STEP {step.number}
                    </span>
                    <h3 className="mt-1.5 text-[1.18rem] font-bold text-[#123B55]">
                      {step.title}
                    </h3>
                    <p className="mt-2.5 text-[0.92rem] leading-[1.65] text-[#71818A]">
                      {step.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
