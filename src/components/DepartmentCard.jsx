import React from 'react';
import {
  HeartPulse,
  Bone,
  Brain,
  Stethoscope,
  Baby,
  HeartHandshake,
  Sparkles,
  Ear,
  ScanLine,
  ArrowRight,
} from 'lucide-react';

const iconMap = {
  HeartPulse,
  Bone,
  Brain,
  Stethoscope,
  Baby,
  HeartHandshake,
  Sparkles,
  Ear,
  ScanLine,
};

/**
 * Reusable Department Card with distinct featured styling for the primary card.
 */
export default function DepartmentCard({ department, index }) {
  const Icon = iconMap[department.iconName] || Stethoscope;
  const delay = (index % 3) * 100;

  return (
    <article
      data-aos="fade-up"
      data-aos-delay={delay}
      className={`group card-hover-elevate relative flex flex-col justify-between rounded-[14px] p-7 border ${
        department.featured
          ? 'bg-[#E8F2F8] border-[#C5DCEB]'
          : 'bg-white border-[#E4ECEA]'
      }`}
    >
      <div>
        <div className="flex items-center justify-between gap-3">
          <span
            className={`inline-flex h-12 w-12 items-center justify-center rounded-[12px] transition-colors duration-300 ${
              department.featured
                ? 'bg-[#123B55] text-white'
                : 'bg-[#DDF3ED] text-[#159D96] group-hover:bg-[#159D96] group-hover:text-white'
            }`}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
          </span>
          <span className="text-[0.72rem] font-semibold uppercase tracking-[0.1em] text-[#71818A]">
            {department.tag}
          </span>
        </div>

        <h3 className="mt-5 text-[1.22rem] font-bold text-[#123B55]">
          {department.title}
        </h3>
        <p className="mt-2.5 text-[0.94rem] leading-[1.65] text-[#71818A]">
          {department.description}
        </p>
      </div>

      <div className="mt-6 pt-4 border-t border-[#E4ECEA]/80">
        <a
          href="#contact"
          className="inline-flex items-center gap-2 text-[0.88rem] font-semibold font-[Manrope] text-[#123B55] group-hover:text-[#159D96] transition-colors"
        >
          <span>Learn More</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </article>
  );
}
