"use client";

import React from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import HeroSection from "@/components/modules/HeroSection";
import AnnouncementTicker from "@/components/modules/AnnouncementTicker";
import StatsCounter from "@/components/modules/StatsCounter";
import NoticeBoard from "@/components/modules/NoticeBoard";
import ImageGallery from "@/components/modules/ImageGallery";
import TestimonialCarousel from "@/components/modules/TestimonialCarousel";
import RecruitersMarquee from "@/components/modules/RecruitersMarquee";
import NewsCard from "@/components/ui/NewsCard";
import EventCard from "@/components/ui/EventCard";

import { newsData } from "@/lib/data/news";
import { eventsData } from "@/lib/data/events";
import { departmentsData } from "@/lib/data/departments";
import { BookOpen, GraduationCap, Flame, Calendar, Award } from "lucide-react";
import Link from "next/link";

export default function Homepage() {
  // Extract top 3 news and events
  const recentNews = newsData.slice(0, 3);
  const upcomingEvents = eventsData.slice(0, 3);

  return (
    <PublicLayout>
      {/* Scroll updates bulletins */}
      <AnnouncementTicker />

      {/* Hero Slider */}
      <HeroSection />

      {/* Stats counter */}
      <StatsCounter />

      {/* Academics Highlights */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-primary dark:text-secondary uppercase tracking-widest block mb-2">
              BHU Academics
            </span>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-800 dark:text-white leading-tight">
              Fields of Intellectual Pursuits
            </h2>
            <div className="h-1 w-12 bg-primary dark:bg-secondary mx-auto mt-4" />
            <p className="text-xs md:text-sm text-slate-500 mt-4 leading-relaxed">
              Explore our historic faculties, advanced learning environments, and customized research frameworks.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Institute of Agricultural Sciences",
                desc: "Conducting climate-resilient crop research, organic soil customization, and agrometeorology studies.",
                slug: "agronomy",
                icon: Flame
              },
              {
                title: "Institute of Medical Sciences",
                desc: "Outstanding clinical education and tertiary care wings providing medical, surgical, and Ayurvedic learning.",
                slug: "medicine",
                icon: Award
              },
              {
                title: "Institute of Technology (IIT)",
                desc: "Pioneering technology pedagogy, advanced computation labs, VLSI engineering, and patent support structures.",
                slug: "computer-science-engineering",
                icon: GraduationCap
              }
            ].map((inst, i) => {
              const Icon = inst.icon;
              return (
                <div 
                  key={i} 
                  className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    <div className="bg-primary/5 dark:bg-secondary/5 h-12 w-12 rounded-xl flex items-center justify-center text-primary dark:text-secondary mb-6 group-hover:scale-105 transition-transform">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="font-serif font-bold text-lg text-slate-850 dark:text-white mb-3 leading-snug group-hover:text-primary dark:group-hover:text-secondary transition-colors">
                      {inst.title}
                    </h3>
                    <p className="text-xs md:text-sm text-slate-500 leading-relaxed">
                      {inst.desc}
                    </p>
                  </div>
                  <div className="mt-8 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <Link 
                      href={`/academics/departments/${inst.slug}`}
                      className="text-xs font-bold text-primary dark:text-secondary hover:underline inline-flex items-center gap-1.5"
                    >
                      View Department →
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* News, Notices, and Bulletins */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            
            {/* News Grid Column (takes 2 cols) */}
            <div className="lg:col-span-2 space-y-8">
              <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-800 pb-4">
                <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white">Campus News</h2>
                <Link href="/news" className="text-xs font-bold text-primary dark:text-secondary hover:underline">
                  View All News →
                </Link>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {recentNews.slice(0, 2).map((art) => (
                  <NewsCard key={art.slug} article={art} />
                ))}
              </div>
            </div>

            {/* Notice Board Column (takes 1 col) */}
            <div className="lg:col-span-1">
              <NoticeBoard />
            </div>

          </div>
        </div>
      </section>

      {/* Events Board */}
      <section className="py-20 bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-4 mb-8">
            <h2 className="font-serif font-bold text-2xl text-slate-850 dark:text-white flex items-center gap-2">
              <Calendar className="h-6 w-6 text-primary dark:text-secondary animate-pulse" /> Upcoming Events
            </h2>
            <Link href="/events" className="text-xs font-bold text-primary dark:text-secondary hover:underline">
              Full Calendar →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {upcomingEvents.map((event) => (
              <EventCard key={event.slug} event={event} />
            ))}
          </div>
        </div>
      </section>

      {/* Campus Virtual Tour / Image Gallery */}
      <section className="py-20 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-primary dark:text-secondary uppercase tracking-widest block mb-2">
              Visual Campus
            </span>
            <h2 className="font-serif font-black text-3xl md:text-4xl text-slate-850 dark:text-white leading-tight">
              Life inside Banaras Hindu University
            </h2>
            <div className="h-1 w-12 bg-primary dark:bg-secondary mx-auto mt-4" />
          </div>

          <ImageGallery />
        </div>
      </section>

      {/* Recruiters strip */}
      <section className="bg-slate-50 dark:bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-6">Our Alumni Work At Leading Organizations Globally</p>
          <RecruitersMarquee />
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-semibold text-primary dark:text-secondary uppercase tracking-widest block mb-2">
              Testimonials
            </span>
            <h2 className="font-serif font-black text-3xl text-slate-850 dark:text-white">
              What Scholars Say
            </h2>
          </div>
          <TestimonialCarousel />
        </div>
      </section>
    </PublicLayout>
  );
}
