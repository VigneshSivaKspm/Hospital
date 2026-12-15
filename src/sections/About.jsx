import React from 'react';
import { Heart, ShieldCheck, Award, Activity, BookOpen } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SafeImage from '../components/SafeImage';

const coreValues = [
  { label: 'Compassion', icon: Heart },
  { label: 'Integrity', icon: ShieldCheck },
  { label: 'Clinical Excellence', icon: Award },
  { label: 'Patient Safety', icon: Activity },
  { label: 'Continuous Learning', icon: BookOpen },
];

/**
 * SECTION 05 — ABOUT AURELIA CARE
 * Asymmetric 55/45 composition showcasing architectural interior and patient care.
 */
export default function About() {
  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-aurelia">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column (~55% -> 6.5 cols on 12-col, using 6 cols with generous composition) */}
          <div className="lg:col-span-6 relative" data-aos="fade-right">
            <div className="relative pb-10 sm:pb-14 pr-0 sm:pr-8">
              <div className="media-frame aspect-[4/3] rounded-[20px] border border-[#E4ECEA] shadow-[0_14px_36px_rgba(18,59,85,0.08)]">
                <SafeImage
                  src="/images/about-interior.jpg"
                  alt="Bright contemporary hospital reception and interior lounge at Aurelia Care"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Overlapping patient interaction image */}
              <div className="mt-5 sm:mt-0 sm:absolute sm:bottom-0 sm:right-0 sm:w-[56%] media-frame aspect-[4/3] rounded-[16px] border-4 border-white shadow-[0_16px_38px_rgba(18,59,85,0.14)]">
                <SafeImage
                  src="/images/about-interaction.jpg"
                  alt="Doctor in a white coat engaging warmly with a patient during consultation"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-6" data-aos="fade-left">
            <SectionHeading
              eyebrow="ABOUT AURELIA CARE"
              title="Healthcare That Puts People First."
              description="At Aurelia Care Multispeciality Hospital, we believe quality healthcare begins with understanding people. Our concept brings together medical expertise, modern facilities and compassionate service to create a healthcare experience centred around every patient's needs."
            />

            {/* Mission & Vision with subtle vertical teal accent line */}
            <div className="mt-7 space-y-5 border-l-[3px] border-[#159D96] pl-5">
              <div>
                <h3 className="text-[0.98rem] font-bold uppercase tracking-[0.06em] text-[#123B55]">
                  Our Mission
                </h3>
                <p className="mt-1 text-[0.94rem] leading-[1.68] text-[#71818A]">
                  To make dependable, patient-focused healthcare accessible through
                  responsible medical practice and compassionate service.
                </p>
              </div>
              <div>
                <h3 className="text-[0.98rem] font-bold uppercase tracking-[0.06em] text-[#123B55]">
                  Our Vision
                </h3>
                <p className="mt-1 text-[0.94rem] leading-[1.68] text-[#71818A]">
                  To create a healthier community through continuous improvement,
                  medical innovation and trusted healthcare experiences.
                </p>
              </div>
            </div>

            {/* Core Values */}
            <div className="mt-8">
              <p className="font-[Manrope] text-[0.82rem] font-bold uppercase tracking-[0.12em] text-[#123B55]">
                Core Values
              </p>
              <div className="mt-3.5 flex flex-wrap gap-2.5">
                {coreValues.map(({ label, icon: Icon }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 rounded-[10px] border border-[#E4ECEA] bg-[#F6F9F8] px-3.5 py-2 text-[0.84rem] font-medium text-[#26343B]"
                  >
                    <Icon className="h-4 w-4 text-[#159D96]" aria-hidden="true" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
