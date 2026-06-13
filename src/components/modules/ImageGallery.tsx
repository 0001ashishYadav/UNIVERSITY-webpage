"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, Maximize2 } from "lucide-react";

interface GalleryImage {
  src: string;
  title: string;
  description: string;
}

const CAMPUS_IMAGES: GalleryImage[] = [
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=800&q=80",
    title: "Swatantrata Bhawan",
    description: "The main university convocation hall with a seating capacity of 3000+"
  },
  {
    src: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=800&q=80",
    title: "Sayaji Rao Gaekwad Library",
    description: "Central library housing over 1.3 million physical volumes and digital catalogs"
  },
  {
    src: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=800&q=80",
    title: "Faculty of Arts Corridor",
    description: "Architectural arches in the historic campus wing constructed in 1916"
  },
  {
    src: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=800&q=80",
    title: "Mahamana Madan Mohan Malaviya Temple",
    description: "Vishwanath Temple located at the heart of the central campus axis"
  },
  {
    src: "https://images.unsplash.com/photo-1599599810769-bcde5a160d32?auto=format&fit=crop&w=800&q=80",
    title: "Agricultural Science Research Farms",
    description: "IAS research fields conducting crop experimentation trials"
  },
  {
    src: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=800&q=80",
    title: "Sir Sunderlal Hospital (IMS-BHU)",
    description: "Academic clinical center serving tertiary healthcare needs in Varanasi"
  }
];

export default function ImageGallery() {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  // Keyboard navigation inside lightbox
  useEffect(() => {
    if (activeIdx === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeIdx]);

  const handleNext = () => {
    setActiveIdx((prev) => (prev === null ? null : (prev + 1) % CAMPUS_IMAGES.length));
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev === null ? null : (prev - 1 + CAMPUS_IMAGES.length) % CAMPUS_IMAGES.length));
  };

  return (
    <div>
      {/* Grid Display */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CAMPUS_IMAGES.map((img, idx) => (
          <div 
            key={idx}
            onClick={() => setActiveIdx(idx)}
            className="group relative h-64 bg-slate-100 dark:bg-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md cursor-pointer border border-slate-200 dark:border-slate-800"
          >
            <Image
              src={img.src}
              alt={img.title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-500"
            />
            {/* Visual Hover Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5 text-white">
              <Maximize2 className="absolute top-4 right-4 h-5 w-5 text-white bg-slate-900/60 p-1.5 rounded-full" />
              <h4 className="font-serif font-bold text-base text-secondary">{img.title}</h4>
              <p className="text-[10px] text-slate-300 leading-snug mt-1">{img.description}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activeIdx !== null && (
        <div 
          className="fixed inset-0 bg-slate-950/95 z-[200] flex flex-col justify-between p-6 animate-in fade-in duration-200"
          onClick={() => setActiveIdx(null)}
        >
          {/* Top bar */}
          <div className="flex justify-between items-center text-white z-10">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              Campus Gallery ({activeIdx + 1} / {CAMPUS_IMAGES.length})
            </span>
            <button 
              onClick={() => setActiveIdx(null)}
              className="p-2 bg-slate-900/60 rounded-full hover:bg-slate-800 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Core content wrapper */}
          <div className="relative flex-grow flex items-center justify-center max-w-5xl mx-auto w-full" onClick={(e) => e.stopPropagation()}>
            {/* Navigation buttons */}
            <button 
              onClick={handlePrev}
              className="absolute left-2 md:left-4 z-10 bg-slate-900/60 text-white hover:bg-slate-800 p-2.5 rounded-full transition-colors active:scale-95"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>

            {/* Active Image */}
            <div className="relative w-full h-[60vh] md:h-[70vh] bg-slate-950">
              <Image
                src={CAMPUS_IMAGES[activeIdx].src}
                alt={CAMPUS_IMAGES[activeIdx].title}
                fill
                className="object-contain"
                priority
              />
            </div>

            <button 
              onClick={handleNext}
              className="absolute right-2 md:right-4 z-10 bg-slate-900/60 text-white hover:bg-slate-800 p-2.5 rounded-full transition-colors active:scale-95"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </div>

          {/* Details footer */}
          <div className="text-center text-white max-w-xl mx-auto z-10">
            <h3 className="font-serif font-bold text-lg md:text-xl text-secondary">
              {CAMPUS_IMAGES[activeIdx].title}
            </h3>
            <p className="text-xs md:text-sm text-slate-400 mt-1.5">
              {CAMPUS_IMAGES[activeIdx].description}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
