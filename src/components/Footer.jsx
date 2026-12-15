import React from 'react';
import { Facebook, Instagram, Linkedin, Youtube, ArrowUp } from 'lucide-react';
import Logo from './Logo';

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Departments', href: '#departments' },
  { label: 'Doctors', href: '#doctors' },
  { label: 'Facilities', href: '#facilities' },
  { label: 'Contact', href: '#contact' },
];

const departmentLinks = [
  'Cardiology',
  'Orthopaedics',
  'Neurology',
  'General Medicine',
  'Paediatrics',
  "Women's Health",
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#contact' },
  { name: 'Instagram', icon: Instagram, href: '#contact' },
  { name: 'LinkedIn', icon: Linkedin, href: '#contact' },
  { name: 'YouTube', icon: Youtube, href: '#contact' },
];

/**
 * Four-column brand footer with explicit demonstration disclaimer.
 */
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#123B55] text-white">
      <div className="container-aurelia pt-16 pb-12">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1 — Brand */}
          <div className="lg:col-span-4">
            <Logo variant="light" />
            <p className="mt-4 font-[Manrope] text-[0.94rem] font-semibold text-[#7CE0DA]">
              "Advanced Care. Compassionate Healing. Healthier Tomorrows."
            </p>
            <p className="mt-3 text-[0.9rem] leading-[1.7] text-white/75 max-w-sm">
              A modern multispeciality healthcare website concept centred around
              compassionate care, medical expertise and patient-focused experiences.
            </p>
          </div>

          {/* Column 2 — Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[Manrope] text-[0.92rem] font-bold uppercase tracking-[0.1em] !text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.9rem]">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-white/75 hover:text-[#7CE0DA] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Medical Departments */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-[0.92rem] font-bold uppercase tracking-[0.1em] !text-white">
              Medical Departments
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.9rem]">
              {departmentLinks.map((dept) => (
                <li key={dept}>
                  <a
                    href="#departments"
                    className="text-white/75 hover:text-[#7CE0DA] transition-colors"
                  >
                    {dept}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-[Manrope] text-[0.92rem] font-bold uppercase tracking-[0.1em] !text-white">
              Contact (Demo)
            </h3>
            <ul className="mt-4 space-y-2.5 text-[0.9rem] text-white/80">
              <li>+91 XXXXX XXXXX</li>
              <li>care@example.com</li>
              <li>Coimbatore, Tamil Nadu, India</li>
            </ul>

            <div className="mt-5 flex items-center gap-2.5">
              {socialLinks.map(({ name, icon: Icon, href }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={`${name} demonstration social link`}
                  title={`${name} (Demonstration link)`}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-white/15 bg-white/5 text-white/80 hover:bg-[#159D96] hover:border-[#159D96] hover:text-white transition-colors"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Prominent Demonstration Disclaimer */}
        <div className="mt-12 rounded-[12px] border border-[#159D96]/35 bg-white/5 px-5 py-4">
          <p className="text-[0.82rem] leading-[1.65] text-white/85">
            <strong className="font-semibold text-[#7CE0DA]">
              DEMONSTRATION WEBSITE:{' '}
            </strong>
            Aurelia Care Multispeciality Hospital is a fictional brand created for
            website design and portfolio presentation. All doctors, testimonials,
            contact information, statistics, packages, facilities and other business
            details are illustrative and must not be interpreted as verified
            hospital information.
          </p>
        </div>

        {/* Bottom Footer Row */}
        <div className="mt-8 pt-6 border-t border-white/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-[0.82rem] text-white/70">
          <p>Copyright © 2026 Aurelia Care. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-5">
            <a href="#contact" className="hover:text-white transition-colors">
              Privacy Policy (Placeholder)
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Terms &amp; Conditions (Placeholder)
            </a>
            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-1.5 rounded-[8px] border border-white/20 px-3 py-1.5 text-white/90 hover:bg-[#159D96] hover:border-[#159D96] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mandatory Developer Credit */}
        <div className="mt-6 pt-5 border-t border-white/10 text-center">
          <p className="whitespace-nowrap text-[13.5px] leading-none text-white/75">
            Crafted By{' '}
            <a
              href="https://www.legendaryone.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="legendary-one-credit inline-block rounded-[4px]"
            >
              Legendary One
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
