import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';
import Button from './Button';

const navLinks = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Departments', href: '#departments', id: 'departments' },
  { label: 'Doctors', href: '#doctors', id: 'doctors' },
  { label: 'Facilities', href: '#facilities', id: 'facilities' },
  { label: 'Patient Guide', href: '#patient-journey', id: 'patient-journey' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

/**
 * SECTION 02 — PREMIUM STICKY HEADER
 * Sticky white navigation bar with scroll shadow, active section tracking,
 * primary Enquire Now CTA, and accessible mobile drawer.
 */
export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sectionIds = navLinks.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full bg-white/95 backdrop-blur-md border-b border-[#E4ECEA] transition-shadow duration-300 ${
        scrolled ? 'shadow-[0_6px_28px_rgba(18,59,85,0.08)]' : ''
      }`}
    >
      <div className="container-aurelia flex items-center justify-between gap-4 py-3.5 lg:py-4">
        <Logo />

        {/* Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-6 xl:gap-7">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                className={`nav-link-underline text-[0.9rem] font-medium font-[Manrope] transition-colors duration-200 ${
                  isActive
                    ? 'is-active text-[#123B55] font-semibold'
                    : 'text-[#26343B] hover:text-[#159D96]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden lg:flex items-center shrink-0">
          <Button href="#contact" variant="primary" showArrow className="px-5 py-2.5 text-[0.88rem]">
            Enquire Now
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex lg:hidden items-center justify-center rounded-[10px] border border-[#E4ECEA] bg-[#F6F9F8] p-2.5 text-[#123B55] hover:bg-[#DDF3ED] transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <div
        id="mobile-navigation-drawer"
        className={`lg:hidden overflow-hidden border-t border-[#E4ECEA] bg-white transition-all duration-300 ease-out ${
          mobileOpen ? 'max-h-[540px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none border-t-0'
        }`}
      >
        <nav aria-label="Mobile Navigation" className="container-aurelia flex flex-col py-4 gap-1">
          {navLinks.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={handleLinkClick}
                className={`rounded-[8px] px-3.5 py-2.5 text-[0.95rem] font-medium font-[Manrope] transition-colors ${
                  isActive
                    ? 'bg-[#DDF3ED]/70 text-[#123B55] font-semibold'
                    : 'text-[#26343B] hover:bg-[#F6F9F8] hover:text-[#159D96]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#E4ECEA] flex flex-col gap-2">
            <Button
              href="#contact"
              variant="primary"
              showArrow
              onClick={handleLinkClick}
              className="w-full justify-center"
            >
              Enquire Now
            </Button>
            <p className="text-center text-[0.75rem] text-[#71818A] pt-1">
              24/7 Emergency Concept • +91 XXXXX XXXXX (Demo)
            </p>
          </div>
        </nav>
      </div>
    </header>
  );
}
