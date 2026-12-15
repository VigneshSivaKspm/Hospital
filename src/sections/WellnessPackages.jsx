import React from 'react';
import { ShieldCheck, Sparkles, HeartHandshake, Check, Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { wellnessPackages } from '../data/packages';

const packageIcons = {
  'essential-health': ShieldCheck,
  'complete-wellness': Sparkles,
  'senior-wellness': HeartHandshake,
};

/**
 * SECTION 11 — HEALTH AND WELLNESS PACKAGES
 * Three-column preventive health concept cards with emphasised centre soft mint card.
 */
export default function WellnessPackages() {
  return (
    <section id="wellness-packages" className="section-pad bg-[#F6F9F8]">
      <div className="container-aurelia">
        <SectionHeading
          eyebrow="PROACTIVE HEALTHCARE"
          title="Make Preventive Health a Priority."
          description="Explore illustrative wellness package concepts designed to demonstrate how preventive healthcare services can be presented online."
          align="center"
        />

        <div className="mt-12 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {wellnessPackages.map((pkg, index) => {
            const Icon = packageIcons[pkg.id] || ShieldCheck;
            const isFeatured = pkg.featured;

            return (
              <article
                key={pkg.id}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className={`card-hover-elevate flex flex-col justify-between rounded-[18px] p-7 sm:p-8 border ${
                  isFeatured
                    ? 'bg-[#DDF3ED] border-[#9AD8CA] shadow-[0_14px_34px_rgba(21,157,150,0.12)]'
                    : 'bg-white border-[#E4ECEA]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-[12px] ${
                        isFeatured
                          ? 'bg-[#123B55] text-white'
                          : 'bg-[#E8F2F8] text-[#159D96]'
                      }`}
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>

                    {pkg.badge && (
                      <span className="rounded-[8px] bg-[#159D96] px-3 py-1 text-[0.72rem] font-semibold font-[Manrope] uppercase tracking-[0.08em] text-white">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-6 text-[1.35rem] font-bold text-[#123B55]">
                    {pkg.title}
                  </h3>
                  <p className="mt-1 text-[0.86rem] text-[#71818A]">{pkg.subtitle}</p>

                  <div className="my-6 h-px bg-[#123B55]/10" aria-hidden="true" />

                  <p className="text-[0.78rem] font-bold uppercase tracking-[0.12em] text-[#123B55]">
                    Illustrative Concept Includes
                  </p>
                  <ul className="mt-4 space-y-3">
                    {pkg.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[0.93rem] text-[#26343B]"
                      >
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white text-[#159D96] border border-[#C7E7DE]">
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    href="#contact"
                    variant={isFeatured ? 'primary' : 'secondary'}
                    showArrow
                    className="w-full justify-center"
                  >
                    Enquire About Packages
                  </Button>
                </div>
              </article>
            );
          })}
        </div>

        {/* Visible Disclaimer */}
        <div className="mt-8 mx-auto max-w-3xl flex items-start justify-center gap-2.5 rounded-[12px] border border-[#E4ECEA] bg-white px-5 py-3.5 text-center sm:text-left">
          <Info className="h-4 w-4 text-[#159D96] shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-[0.82rem] text-[#71818A]">
            Illustrative package descriptions only. Actual services, availability
            and clinical recommendations must be confirmed by a healthcare provider.
          </p>
        </div>
      </div>
    </section>
  );
}
