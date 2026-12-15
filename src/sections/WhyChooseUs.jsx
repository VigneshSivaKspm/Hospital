import React from 'react';
import { HeartHandshake, Layers, MonitorCheck, UserCheck } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SafeImage from '../components/SafeImage';

const features = [
  {
    title: 'Patient-Centred Approach',
    description:
      'Care experiences designed around patient comfort, communication and individual needs.',
    icon: HeartHandshake,
  },
  {
    title: 'Multispeciality Expertise',
    description:
      'A coordinated approach to healthcare across a range of medical specialities.',
    icon: Layers,
  },
  {
    title: 'Modern Diagnostic Environment',
    description:
      'A contemporary diagnostic experience designed to support informed medical evaluation.',
    icon: MonitorCheck,
  },
  {
    title: 'Compassionate Medical Support',
    description:
      'Respectful and supportive interactions throughout the healthcare journey.',
    icon: UserCheck,
  },
];

/**
 * SECTION 07 — WHY CHOOSE AURELIA CARE
 * Soft mint background with asymmetric two-column layout.
 */
export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="section-pad bg-[#DDF3ED]">
      <div className="container-aurelia">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Side */}
          <div className="lg:col-span-5" data-aos="fade-right">
            <SectionHeading
              eyebrow="THE AURELIA DIFFERENCE"
              title="Thoughtful Healthcare. Every Step of the Way."
              description="Healthcare should feel informed, comfortable and personal. Our approach focuses on making every stage of the patient journey clear and supportive."
            />

            <div className="mt-8 media-frame aspect-[4/5] max-w-[440px] rounded-[20px] border border-white/80 shadow-[0_14px_34px_rgba(18,59,85,0.1)]">
              <SafeImage
                src="/images/why-choose.jpg"
                alt="Specialist healthcare professional reviewing diagnostic notes on a tablet"
                objectPosition="center top"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Side — Four Vertically Arranged Feature Blocks */}
          <div className="lg:col-span-7 lg:pt-4">
            <div className="rounded-[20px] bg-white/85 backdrop-blur-sm border border-[#C7E7DE] divide-y divide-[#E4ECEA] px-6 sm:px-8">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <article
                    key={feature.title}
                    data-aos="fade-up"
                    data-aos-delay={index * 100}
                    className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5 py-7"
                  >
                    <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[#E8F2F8] text-[#123B55] border border-[#D4E6F0]">
                      <Icon className="h-5 w-5 text-[#159D96]" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-[1.15rem] font-bold text-[#123B55]">
                        {feature.title}
                      </h3>
                      <p className="mt-1.5 text-[0.95rem] leading-[1.68] text-[#71818A]">
                        {feature.description}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
