"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Compass, GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface Slide {
  image: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
}

const HERO_SLIDES: Slide[] = [
  {
    image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&w=1920&q=80",
    title: "Centenary of Academic Excellence",
    subtitle: "Nurturing leaders, fostering scientific breakthroughs, and preserving cultural legacy since 1916.",
    ctaText: "Explore Academics",
    ctaLink: "/academics"
  },
  {
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&w=1920&q=80",
    title: "Pioneering Quantum Research Hubs",
    subtitle: "Establishing next-generation Quantum Information & Simulation centers funded by central ministries.",
    ctaText: "Discover Research",
    ctaLink: "/research"
  },
  {
    image: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1920&q=80",
    title: "Admissions Open for Session 2026-27",
    subtitle: "Join India's premier residential central university and find your true calling.",
    ctaText: "Apply Online Now",
    ctaLink: "/admissions"
  }
];

export default function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 7000); // 7 seconds slide intervals
    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  return (
    <section className="relative w-full h-[90vh] min-h-[550px] md:h-screen bg-slate-950 overflow-hidden flex items-center justify-center">
      {/* Background Slides */}
      <div className="absolute inset-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSlide}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1 }}
            className="absolute inset-0 w-full h-full"
          >
            <Image
              src={HERO_SLIDES[activeSlide].image}
              alt={HERO_SLIDES[activeSlide].title}
              fill
              priority
              className="object-cover object-center"
            />
            {/* Elegant dark gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/50 to-slate-950/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Slide Text Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-15 w-full text-center md:text-left text-white pt-10">
        <div className="max-w-3xl space-y-6">
          {/* Accent flag */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            key={`flag-${activeSlide}`}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-1.5 bg-secondary/15 border border-secondary/30 text-secondary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
          >
            <GraduationCap className="h-4 w-4" /> NAAC A++ Central University
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={`title-${activeSlide}`}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif font-black text-4xl sm:text-5xl md:text-6xl tracking-tight leading-tight"
          >
            {HERO_SLIDES[activeSlide].title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={`desc-${activeSlide}`}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-slate-200 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl font-medium"
          >
            {HERO_SLIDES[activeSlide].subtitle}
          </motion.p>

          {/* Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            key={`cta-${activeSlide}`}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4"
          >
            <Link href={HERO_SLIDES[activeSlide].ctaLink} className="w-full sm:w-auto">
              <Button variant="secondary" size="lg" className="w-full sm:w-auto flex items-center gap-2 group">
                {HERO_SLIDES[activeSlide].ctaText}
                <ArrowRight className="h-4.5 w-4.5 transform group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link href="/about" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto text-white border-white/30 hover:bg-white/10 hover:border-white flex items-center gap-2">
                <Compass className="h-4.5 w-4.5 text-secondary" /> Virtual Campus Tour
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Manual Slide Controls */}
      <button
        onClick={handlePrev}
        className="hidden md:flex absolute left-8 top-1/2 -translate-y-1/2 p-3 bg-white/5 border border-white/15 rounded-full hover:bg-white/15 text-white transition-all active:scale-90"
        aria-label="Previous Slide"
      >
        <ChevronLeft className="h-6 w-6" />
      </button>
      <button
        onClick={handleNext}
        className="hidden md:flex absolute right-8 top-1/2 -translate-y-1/2 p-3 bg-white/5 border border-white/15 rounded-full hover:bg-white/15 text-white transition-all active:scale-90"
        aria-label="Next Slide"
      >
        <ChevronRight className="h-6 w-6" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-3 z-15">
        {HERO_SLIDES.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setActiveSlide(idx)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeSlide === idx ? "w-8 bg-secondary" : "w-2.5 bg-white/30 hover:bg-white/50"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
