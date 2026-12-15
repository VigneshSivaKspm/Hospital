import React from 'react';
import { ChevronDown } from 'lucide-react';

/**
 * Accessible FAQ accordion item controlled by parent state.
 */
export default function FAQItem({ item, isOpen, onToggle }) {
  const headingId = `${item.id}-heading`;
  const panelId = `${item.id}-panel`;

  return (
    <div
      className={`rounded-[12px] border transition-colors duration-200 ${
        isOpen
          ? 'bg-white border-[#159D96]/50 shadow-[0_8px_24px_rgba(18,59,85,0.06)]'
          : 'bg-white border-[#E4ECEA] hover:border-[#159D96]/35'
      }`}
    >
      <h3 id={headingId} className="m-0">
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer rounded-[12px]"
        >
          <span className="font-[Manrope] text-[0.98rem] sm:text-[1.04rem] font-semibold text-[#123B55]">
            {item.question}
          </span>
          <span
            className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] transition-colors duration-200 ${
              isOpen
                ? 'bg-[#159D96] text-white'
                : 'bg-[#F6F9F8] text-[#123B55]'
            }`}
          >
            <ChevronDown
              className={`h-4 w-4 transition-transform duration-300 ${
                isOpen ? 'rotate-180' : ''
              }`}
              aria-hidden="true"
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={headingId}
        className={`grid transition-all duration-300 ease-out ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-[0.94rem] leading-[1.7] text-[#71818A]">
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
