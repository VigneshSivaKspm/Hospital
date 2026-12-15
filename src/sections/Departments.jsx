import React from 'react';
import SectionHeading from '../components/SectionHeading';
import DepartmentCard from '../components/DepartmentCard';
import { departments } from '../data/departments';

/**
 * SECTION 06 — MEDICAL DEPARTMENTS
 * Sophisticated 3-column desktop grid showcasing 9 speciality cards.
 */
export default function Departments() {
  return (
    <section id="departments" className="section-pad bg-[#F6F9F8]">
      <div className="container-aurelia">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="OUR MEDICAL EXPERTISE"
            title="Comprehensive Care Across Specialities."
            description="Explore a range of medical specialities designed to support patients through preventive care, diagnosis, treatment and recovery."
          />
          <p className="text-[0.8rem] text-[#71818A] md:max-w-[240px] md:text-right">
            Illustrative department summaries for demonstration presentation.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((department, index) => (
            <DepartmentCard
              key={department.id}
              department={department}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
