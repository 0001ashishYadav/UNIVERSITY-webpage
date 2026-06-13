"use client";

import React, { useCallback } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { testimonialsData } from "@/lib/data/testimonials";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

export default function TestimonialCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <div className="relative max-w-4xl mx-auto px-4">
      {/* Embla Viewport */}
      <div className="embla overflow-hidden" ref={emblaRef}>
        <div className="embla__container flex">
          {testimonialsData.map((testimonial, idx) => (
            <div key={idx} className="embla__slide flex-[0_0_100%] min-w-0 p-4">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-sm flex flex-col md:flex-row gap-8 items-center text-center md:text-left relative">
                {/* Decorative Quote Icon */}
                <Quote className="absolute top-6 right-6 h-12 w-12 text-slate-100 dark:text-slate-800 shrink-0" />
                
                {/* Photo */}
                <div className="relative h-24 w-24 rounded-full overflow-hidden border-2 border-primary dark:border-secondary shrink-0 shadow-md">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* Content */}
                <div className="flex-grow space-y-4">
                  <p className="text-sm md:text-base italic text-slate-600 dark:text-slate-350 leading-relaxed font-medium">
                    &ldquo;{testimonial.quote}&rdquo;
                  </p>
                  <div>
                    <h4 className="font-serif font-bold text-base text-primary dark:text-secondary">
                      {testimonial.name}
                    </h4>
                    <p className="text-xs font-semibold text-slate-450 uppercase tracking-wider">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Navigation Buttons */}
      <button
        onClick={scrollPrev}
        className="absolute top-1/2 -left-4 md:-left-8 -translate-y-1/2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-full shadow-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-primary transition-all active:scale-95"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>
      <button
        onClick={scrollNext}
        className="absolute top-1/2 -right-4 md:-right-8 -translate-y-1/2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2 rounded-full shadow-md hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-primary transition-all active:scale-95"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-5 w-5" />
      </button>
    </div>
  );
}
