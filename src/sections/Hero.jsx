import React from 'react';
import {
  CheckCircle2,
  Cross,
  HeartHandshake,
  ChevronDown,
} from 'lucide-react';
import Button from '../components/Button';
import SafeImage from '../components/SafeImage';

const trustIndicators = [
  'Comprehensive Medical Care.',
  'Patient-Centred Approach.',
  'Advanced Diagnostic Facilities.',
];

/**
 * SECTION 03 — HERO SECTION
 * Asymmetric two-column composition with editorial typography and layered medical imagery.
 */
export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-white pt-10 pb-14 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle ambient background geometry */}
      <div
        className="pointer-events-none absolute -top-24 -right-24 h-[420px] w-[420px] rounded-full bg-[#DDF3ED]/60 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-[#E8F2F8]/80 blur-3xl"
        aria-hidden="true"
      />

      <div className="container-aurelia relative z-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Column */}
          <div className="lg:col-span-6" data-aos="fade-right">
            <span className="eyebrow-label">
              <span className="inline-block h-[2px] w-5 rounded-full bg-[#159D96]" aria-hidden="true" />
              YOUR HEALTH, OUR PRIORITY
            </span>

            <h1 className="hero-display-title mt-4 text-[#123B55]">
              Exceptional Healthcare.{' '}
              <span className="text-[#159D96]">Delivered with Compassion.</span>
            </h1>

            <p className="mt-5 max-w-[540px] text-[1.03rem] sm:text-[1.08rem] leading-[1.72] text-[#71818A]">
              Discover a better healthcare experience at LEO Hospital. From expert
              medical consultations to advanced diagnostics and comprehensive
              treatment, we bring trusted multispeciality care closer to you.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <Button href="#departments" variant="primary" showArrow className="w-full sm:w-auto">
                Explore Our Departments
              </Button>
              <Button href="#doctors" variant="secondary" className="w-full sm:w-auto">
                Meet Our Specialists
              </Button>
            </div>

            {/* Compact Trust Indicators */}
            <ul className="mt-9 pt-7 border-t border-[#E4ECEA] grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              {trustIndicators.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-[0.84rem] font-medium text-[#26343B]"
                >
                  <CheckCircle2
                    className="h-4 w-4 mt-0.5 text-[#159D96] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Column — Editorial Image Composition */}
          <div className="lg:col-span-6 relative" data-aos="fade-left">
            <div className="relative mx-auto max-w-[540px] lg:ml-auto lg:mr-0">
              {/* Soft mint geometric backing shape */}
              <div
                className="absolute -top-4 -right-4 sm:-top-6 sm:-right-6 h-full w-full rounded-[26px] bg-[#DDF3ED] -z-10"
                aria-hidden="true"
              />
              {/* Soft blue accent bar */}
              <div
                className="hidden sm:block absolute -bottom-5 -left-5 h-32 w-32 rounded-[20px] bg-[#E8F2F8] border border-[#D4E6F0] -z-10"
                aria-hidden="true"
              />

              <div className="media-frame aspect-[4/5] sm:aspect-[5/6] rounded-[22px] border border-[#E4ECEA] shadow-[0_18px_45px_rgba(18,59,85,0.1)]">
                <SafeImage
                  src="/images/hero-doctor.jpg"
                  alt="Senior physician in a white coat smiling warmly in a modern sunlit hospital atrium"
                  loading="eager"
                  objectPosition="center top"
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Floating Card 1: 24/7 Emergency Care */}
              <div
                data-aos="zoom-in"
                data-aos-delay="150"
                className="animate-float-slow absolute top-5 -left-2 sm:-left-8 rounded-[12px] bg-white/95 backdrop-blur-sm px-4 py-3 border border-[#E4ECEA] shadow-[0_10px_28px_rgba(18,59,85,0.1)] flex items-center gap-3"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] bg-[#DDF3ED] text-[#159D96]">
                  <Cross className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-[Manrope] text-[0.86rem] font-bold text-[#123B55] leading-tight">
                    24/7 Emergency Care
                  </p>
                  <p className="text-[0.72rem] text-[#71818A] mt-0.5">
                    Hospital Care Concept
                  </p>
                </div>
              </div>

              {/* Floating Card 2: Patient-First Care */}
              <div
                data-aos="zoom-in"
                data-aos-delay="250"
                className="animate-float-slow-delayed absolute bottom-6 -right-2 sm:-right-6 rounded-[12px] bg-[#123B55] text-white px-4 py-3 shadow-[0_12px_30px_rgba(18,59,85,0.18)] flex items-center gap-3"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] bg-[#159D96] text-white">
                  <HeartHandshake className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-[Manrope] text-[0.86rem] font-bold leading-tight">
                    Patient-First Care
                  </p>
                  <p className="text-[0.72rem] text-white/75 mt-0.5">
                    Thoughtful Clinical Experience
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div className="mt-10 sm:mt-14 flex justify-center">
          <a
            href="#highlights"
            className="inline-flex flex-col items-center gap-1.5 text-[0.76rem] font-medium font-[Manrope] uppercase tracking-[0.14em] text-[#71818A] hover:text-[#159D96] transition-colors"
          >
            <span>Scroll to Explore</span>
            <ChevronDown className="h-4 w-4 text-[#159D96] animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
