import React from 'react';
import SectionHeading from '../components/SectionHeading';
import FacilityCard from '../components/FacilityCard';
import { facilities } from '../data/facilities';

/**
 * SECTION 09 — HOSPITAL FACILITIES
 * Editorial bento grid with 1 large, 2 medium, and 3 smaller supporting blocks.
 */
export default function Facilities() {
  const [emergency, diagnostic, rooms, icu, surgical, pharmacy] = facilities;

  return (
    <section id="facilities" className="section-pad bg-[#F6F9F8]">
      <div className="container-aurelia">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="CARE SUPPORTED BY MODERN FACILITIES"
            title="Designed Around Comfort, Care and Confidence."
            description="Explore the essential healthcare environments and support facilities represented in the LEO Hospital hospital concept."
          />
          <p className="text-[0.8rem] text-[#71818A] md:max-w-[260px] md:text-right">
            Illustrative facility concepts only — not operational hospital claims.
          </p>
        </div>

        {/* Editorial Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* Large Block (~half of upper grid) */}
          <FacilityCard
            facility={emergency}
            index={0}
            className="md:col-span-2 lg:col-span-6 lg:row-span-2 min-h-[300px] sm:min-h-[360px] lg:min-h-[460px]"
          />

          {/* Two Medium Blocks */}
          <FacilityCard
            facility={diagnostic}
            index={1}
            className="lg:col-span-6 min-h-[220px] lg:min-h-[220px]"
          />
          <FacilityCard
            facility={rooms}
            index={2}
            className="lg:col-span-6 min-h-[220px] lg:min-h-[220px]"
          />

          {/* Three Smaller Supporting Blocks */}
          <FacilityCard
            facility={icu}
            index={3}
            className="lg:col-span-4 min-h-[230px]"
          />
          <FacilityCard
            facility={surgical}
            index={4}
            className="lg:col-span-4 min-h-[230px]"
          />
          <FacilityCard
            facility={pharmacy}
            index={5}
            className="md:col-span-2 lg:col-span-4 min-h-[230px]"
          />
        </div>
      </div>
    </section>
  );
}
