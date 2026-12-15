import React, { useState } from 'react';
import SectionHeading from '../components/SectionHeading';
import FAQItem from '../components/FAQItem';
import { faqs } from '../data/faqs';

/**
 * SECTION 14 — FREQUENTLY ASKED QUESTIONS
 * Accessible accordion allowing one question open at a time.
 */
export default function FAQ() {
  const [openId, setOpenId] = useState('faq-1');

  const handleToggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="section-pad bg-[#F6F9F8]">
      <div className="container-aurelia">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4" data-aos="fade-up">
            <SectionHeading
              eyebrow="HELPFUL INFORMATION"
              title="Questions, Answered."
              description="Clear answers explaining the scope of this Aurelia Care hospital website demonstration."
            />
          </div>

          <div className="lg:col-span-8 space-y-3.5" data-aos="fade-up" data-aos-delay="100">
            {faqs.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
