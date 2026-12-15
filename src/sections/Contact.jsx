import React from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Linkedin,
  Youtube,
  Info,
  Navigation,
} from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import Button from '../components/Button';
import { departments } from '../data/departments';

const contactDetails = [
  {
    label: 'Address (Demonstration Placeholder)',
    value:
      'Aurelia Care Multispeciality Hospital, Healthcare Avenue, Coimbatore, Tamil Nadu, India — Demonstration Address.',
    icon: MapPin,
  },
  {
    label: 'Phone',
    value: '+91 XXXXX XXXXX',
    icon: Phone,
  },
  {
    label: 'Email',
    value: 'care@example.com',
    icon: Mail,
  },
  {
    label: 'Working Hours',
    value: 'Monday – Sunday | 24/7 Emergency Support Concept',
    icon: Clock,
  },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook },
  { name: 'Instagram', icon: Instagram },
  { name: 'LinkedIn', icon: Linkedin },
  { name: 'YouTube', icon: Youtube },
];

/**
 * SECTION 16 — CONTACT AND ENQUIRY
 * Two-column demonstration contact details, placeholder map, and non-submitting visual enquiry form.
 */
export default function Contact() {
  return (
    <section id="contact" className="section-pad bg-white">
      <div className="container-aurelia">
        <SectionHeading
          eyebrow="CONNECT WITH AURELIA CARE"
          title="We're Here to Help You Find Your Way."
          description="Explore the contact information and enquiry interface presented in this hospital website demonstration."
        />

        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column — Contact Information & Map Placeholder */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6" data-aos="fade-right">
            <div className="rounded-[18px] border border-[#E4ECEA] bg-[#F6F9F8] p-6 sm:p-8 space-y-6">
              {contactDetails.map(({ label, value, icon: Icon }) => (
                <div key={label} className="flex items-start gap-4">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white border border-[#E4ECEA] text-[#159D96]">
                    <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-[Manrope] text-[0.78rem] font-bold uppercase tracking-[0.1em] text-[#123B55]">
                      {label}
                    </p>
                    <p className="mt-1 text-[0.92rem] leading-[1.6] text-[#26343B]">
                      {value}
                    </p>
                  </div>
                </div>
              ))}

              {/* Social Icons */}
              <div className="pt-4 border-t border-[#E4ECEA] flex items-center justify-between gap-4">
                <span className="font-[Manrope] text-[0.82rem] font-semibold text-[#123B55]">
                  Social Channels (Demo)
                </span>
                <div className="flex items-center gap-2">
                  {socialLinks.map(({ name, icon: Icon }) => (
                    <a
                      key={name}
                      href="#contact"
                      aria-label={`${name} demonstration link`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E4ECEA] bg-white text-[#123B55] hover:bg-[#159D96] hover:border-[#159D96] hover:text-white transition-colors"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Map Placeholder */}
            <div
              className="relative overflow-hidden rounded-[18px] border border-[#E4ECEA] bg-[#E8F2F8] p-6 min-h-[190px] flex flex-col justify-between"
              role="region"
              aria-label="Illustrative campus map placeholder"
            >
              {/* Decorative map grid lines */}
              <svg
                className="pointer-events-none absolute inset-0 h-full w-full opacity-40"
                viewBox="0 0 400 200"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path d="M0 50H400M0 110H400M0 165H400" stroke="#C5DCEB" strokeWidth="1.5" />
                <path d="M70 0V200M180 0V200M300 0V200" stroke="#C5DCEB" strokeWidth="1.5" />
                <path d="M35 170L180 110L355 40" stroke="#159D96" strokeWidth="2.5" strokeDasharray="6 6" />
              </svg>

              <div className="relative z-10 flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-[6px] bg-white/95 px-2.5 py-1 text-[0.72rem] font-semibold text-[#123B55] border border-[#D4E6F0]">
                  <Navigation className="h-3.5 w-3.5 text-[#159D96]" aria-hidden="true" />
                  Map Placeholder
                </span>
                <span className="text-[0.72rem] font-medium text-[#71818A]">
                  No real map location
                </span>
              </div>

              <div className="relative z-10 mt-8 rounded-[10px] bg-white/95 backdrop-blur-sm px-4 py-3 border border-[#D4E6F0]">
                <p className="font-[Manrope] text-[0.88rem] font-bold text-[#123B55]">
                  Healthcare Avenue, Coimbatore (Illustrative)
                </p>
                <p className="text-[0.78rem] text-[#71818A] mt-0.5">
                  Placeholder visual representing hospital campus wayfinding.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Visual-Only Demonstration Enquiry Form */}
          <div className="lg:col-span-7" data-aos="fade-left">
            <div className="rounded-[20px] border border-[#E4ECEA] bg-[#F6F9F8] p-6 sm:p-8 lg:p-10">
              <div className="mb-6 flex items-start gap-3 rounded-[12px] border border-[#9AD8CA] bg-[#DDF3ED] px-4 py-3.5 text-[#123B55]">
                <Info className="h-5 w-5 text-[#159D96] shrink-0 mt-0.5" aria-hidden="true" />
                <p className="text-[0.86rem] font-medium leading-[1.55]">
                  This is a demonstration form. No information is submitted,
                  collected or stored.
                </p>
              </div>

              <form
                onSubmit={(e) => e.preventDefault()}
                noValidate
                aria-label="Visual-only demonstration enquiry form"
                className="space-y-5"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-full-name"
                      className="block font-[Manrope] text-[0.84rem] font-semibold text-[#123B55] mb-2"
                    >
                      Full Name
                    </label>
                    <input
                      id="demo-full-name"
                      name="fullName"
                      type="text"
                      placeholder="Enter your name (Demo UI)"
                      className="w-full rounded-[10px] border border-[#E4ECEA] bg-white px-4 py-3 text-[0.94rem] text-[#26343B] placeholder:text-[#71818A]/70 focus:border-[#159D96] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-email"
                      className="block font-[Manrope] text-[0.84rem] font-semibold text-[#123B55] mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="demo-email"
                      name="email"
                      type="email"
                      placeholder="name@example.com (Demo UI)"
                      className="w-full rounded-[10px] border border-[#E4ECEA] bg-white px-4 py-3 text-[0.94rem] text-[#26343B] placeholder:text-[#71818A]/70 focus:border-[#159D96] focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="block font-[Manrope] text-[0.84rem] font-semibold text-[#123B55] mb-2"
                    >
                      Phone Number
                    </label>
                    <input
                      id="demo-phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX (Demo UI)"
                      className="w-full rounded-[10px] border border-[#E4ECEA] bg-white px-4 py-3 text-[0.94rem] text-[#26343B] placeholder:text-[#71818A]/70 focus:border-[#159D96] focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="demo-department"
                      className="block font-[Manrope] text-[0.84rem] font-semibold text-[#123B55] mb-2"
                    >
                      Department of Interest
                    </label>
                    <select
                      id="demo-department"
                      name="department"
                      defaultValue=""
                      className="w-full rounded-[10px] border border-[#E4ECEA] bg-white px-4 py-3 text-[0.94rem] text-[#26343B] focus:border-[#159D96] focus:outline-none transition-colors"
                    >
                      <option value="" disabled>
                        Select a department
                      </option>
                      {departments.map((dept) => (
                        <option key={dept.id} value={dept.id}>
                          {dept.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="demo-message"
                    className="block font-[Manrope] text-[0.84rem] font-semibold text-[#123B55] mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="demo-message"
                    name="message"
                    rows={4}
                    placeholder="Share a demonstration enquiry note (nothing is transmitted or stored)..."
                    className="w-full rounded-[10px] border border-[#E4ECEA] bg-white px-4 py-3 text-[0.94rem] text-[#26343B] placeholder:text-[#71818A]/70 focus:border-[#159D96] focus:outline-none transition-colors resize-y"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                  <Button
                    type="button"
                    variant="primary"
                    showArrow
                    aria-disabled="true"
                    title="Visual-only demonstration button — no data is submitted"
                    className="sm:w-auto opacity-90"
                  >
                    Submit Enquiry
                  </Button>
                  <p className="text-[0.78rem] text-[#71818A]">
                    Visual demonstration interface only — submission is disabled.
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
