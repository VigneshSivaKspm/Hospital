import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

import TopBar from './components/TopBar';
import Header from './components/Header';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';

import Hero from './sections/Hero';
import Statistics from './sections/Statistics';
import About from './sections/About';
import Departments from './sections/Departments';
import WhyChooseUs from './sections/WhyChooseUs';
import Doctors from './sections/Doctors';
import Facilities from './sections/Facilities';
import PatientJourney from './sections/PatientJourney';
import WellnessPackages from './sections/WellnessPackages';
import Gallery from './sections/Gallery';
import Testimonials from './sections/Testimonials';
import FAQ from './sections/FAQ';
import CTA from './sections/CTA';
import Contact from './sections/Contact';

/**
 * Root single-page application for Aurelia Care Multispeciality Hospital.
 */
export default function App() {
  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 70,
      delay: 0,
      disable: prefersReducedMotion,
    });
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#26343B]">
      <TopBar />
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <Statistics />
        <About />
        <Departments />
        <WhyChooseUs />
        <Doctors />
        <Facilities />
        <PatientJourney />
        <WellnessPackages />
        <Gallery />
        <Testimonials />
        <FAQ />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
