import React, { useState, useEffect } from 'react';
import { Expand, X } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import SafeImage from '../components/SafeImage';
import { galleryItems } from '../data/gallery';

/**
 * SECTION 12 — HEALTHCARE GALLERY
 * Asymmetric masonry-style grid of six distinct healthcare environment images
 * with an accessible React-state lightbox.
 */
export default function Gallery() {
  const [selectedItem, setSelectedItem] = useState(null);

  useEffect(() => {
    if (!selectedItem) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedItem]);

  return (
    <section id="gallery" className="section-pad bg-white">
      <div className="container-aurelia">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHeading
            eyebrow="INSIDE AURELIA CARE"
            title="A Glimpse Into a Thoughtful Care Environment."
          />
          <p className="text-[0.84rem] text-[#71818A] md:max-w-[300px] md:text-right">
            Select any photograph to preview a closer view of the hospital
            environment concept.
          </p>
        </div>

        {/* Asymmetric Masonry Columns */}
        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6">
          {galleryItems.map((item, index) => (
            <figure
              key={item.id}
              data-aos="zoom-in"
              data-aos-delay={(index % 3) * 100}
              className="break-inside-avoid group overflow-hidden rounded-[16px] border border-[#E4ECEA] bg-[#F6F9F8]"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                aria-label={`View larger image: ${item.title}`}
                className="relative block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#159D96]"
              >
                <div className={`w-full overflow-hidden bg-[#E8F2F8] ${item.aspect}`}>
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    className="img-hover-zoom h-full w-full object-cover"
                  />
                </div>
                <span
                  className="absolute top-3 right-3 inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-white/90 text-[#123B55] opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 shadow-sm"
                  aria-hidden="true"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </button>
              <figcaption className="p-4 sm:p-5">
                <p className="font-[Manrope] text-[0.96rem] font-bold text-[#123B55]">
                  {item.title}
                </p>
                <p className="mt-1 text-[0.82rem] leading-[1.55] text-[#71818A]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#123B55]/85 backdrop-blur-sm p-4 sm:p-8"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-[18px] bg-white shadow-2xl border border-[#E4ECEA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#E4ECEA] px-5 py-3.5">
              <div>
                <p className="font-[Manrope] text-[1rem] font-bold text-[#123B55]">
                  {selectedItem.title}
                </p>
                <p className="text-[0.8rem] text-[#71818A]">{selectedItem.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close gallery preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[#E4ECEA] bg-[#F6F9F8] text-[#123B55] hover:bg-[#159D96] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="max-h-[75vh] w-full overflow-hidden bg-[#F6F9F8]">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.alt}
                loading="eager"
                className="max-h-[75vh] w-full object-contain mx-auto"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
