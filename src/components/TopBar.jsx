import React from 'react';
import { Phone, Clock, MapPin, HeartHandshake, ShieldAlert } from 'lucide-react';

/**
 * SECTION 01 — TOP INFORMATION BAR
 * Slim deep navy strip displaying demonstration contact and hours placeholders.
 */
export default function TopBar() {
  return (
    <div className="bg-[#123B55] text-white border-b border-white/10">
      <div className="container-aurelia flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-2.5 text-[0.78rem]">
        {/* Left side */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5 font-medium text-white/95">
            <ShieldAlert className="h-3.5 w-3.5 text-[#159D96] shrink-0" aria-hidden="true" />
            <span>Emergency Care: Available 24/7</span>
          </span>
          <span className="hidden sm:inline-block h-3 w-px bg-white/20" aria-hidden="true" />
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 text-white/90 hover:text-[#7CE0DA] transition-colors"
            title="Demonstration phone placeholder"
          >
            <Phone className="h-3.5 w-3.5 text-[#159D96] shrink-0" aria-hidden="true" />
            <span>Phone: +91 XXXXX XXXXX</span>
          </a>
        </div>

        {/* Right side */}
        <div className="hidden md:flex items-center gap-5 text-white/85">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-3.5 w-3.5 text-[#159D96] shrink-0" aria-hidden="true" />
            <span>Monday – Sunday</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <HeartHandshake className="h-3.5 w-3.5 text-[#159D96] shrink-0" aria-hidden="true" />
            <span>Patient Support</span>
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#159D96] shrink-0" aria-hidden="true" />
            <span>Coimbatore (Demo Location)</span>
          </span>
          <span className="rounded bg-white/10 px-2 py-0.5 text-[0.68rem] font-medium tracking-wide text-[#A8E6E1]">
            Demo Placeholders
          </span>
        </div>
      </div>
    </div>
  );
}
