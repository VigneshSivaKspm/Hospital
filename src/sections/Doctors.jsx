import React from 'react';
import { Info } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import DoctorCard from '../components/DoctorCard';
import { doctors } from '../data/doctors';

/**
 * SECTION 08 — FEATURED DOCTORS
 * Four-column desktop layout displaying fictional demonstration profiles.
 */
export default function Doctors() {
  return (
    <section id="doctors" className="section-pad bg-white">
      <div className="container-aurelia">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="MEET OUR MEDICAL TEAM"
            title="People Behind the Care."
            description="Meet the fictional specialist profiles created to demonstrate how a hospital can introduce its medical professionals and areas of expertise."
          />

          <div className="inline-flex items-start gap-2.5 rounded-[10px] border border-[#E4ECEA] bg-[#F6F9F8] px-4 py-3 text-[0.8rem] text-[#71818A] lg:max-w-[320px]">
            <Info className="h-4 w-4 text-[#159D96] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              All specialist profiles shown below are fictional demonstration
              profiles and do not represent real licensed medical practitioners.
            </span>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {doctors.map((doctor, index) => (
            <DoctorCard key={doctor.id} doctor={doctor} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
