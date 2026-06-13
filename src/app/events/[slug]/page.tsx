import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { eventsData } from "@/lib/data/events";
import { CalendarDays, Clock, MapPin, ArrowLeft, Send } from "lucide-react";
import { formatDate } from "@/lib/utils";
import EventCard from "@/components/ui/EventCard";
import RSVPButtonClient from "./RSVPButtonClient"; // Client button for event actions

interface EventDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return eventsData.map((ev) => ({
    slug: ev.slug,
  }));
}

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const event = eventsData.find((e) => e.slug === params.slug);
  if (!event) return {};

  return {
    title: event.title,
    description: event.description,
    openGraph: {
      title: event.title,
      description: event.description,
      type: "website",
      images: [{ url: event.image }],
    },
  };
}

export default function EventDetailPage({ params }: EventDetailPageProps) {
  const event = eventsData.find((e) => e.slug === params.slug);

  if (!event) {
    notFound();
  }

  // Related events
  const related = eventsData.filter((e) => e.type === event.type && e.slug !== event.slug).slice(0, 2);

  const breadcrumbs = [
    { label: "Events Calendar", href: "/events" },
    { label: event.title }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Main Info (takes 2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/events" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-secondary hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to Events Calendar
            </Link>

            <div className="space-y-4">
              <span className="bg-secondary text-slate-900 text-[9px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                {event.type} Session
              </span>
              <h1 className="font-serif font-black text-2xl sm:text-3xl md:text-4xl text-slate-850 dark:text-white leading-tight">
                {event.title}
              </h1>
            </div>

            {/* Featured Image */}
            <div className="relative w-full h-80 md:h-[40vh] bg-slate-100 dark:bg-slate-900 rounded-2xl overflow-hidden shadow">
              <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Description */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
              <h3 className="font-serif font-bold text-xl text-slate-850 dark:text-white border-b pb-2">Description & Schedule</h3>
              <p className="text-xs md:text-sm text-slate-600 dark:text-slate-450 leading-relaxed font-medium">
                {event.description}
              </p>
            </div>

            {/* Related Events */}
            {related.length > 0 && (
              <div className="space-y-6 pt-6">
                <h3 className="font-serif font-bold text-xl text-slate-850 dark:text-white border-b pb-3">Other Upcoming Events</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                  {related.map((ev) => (
                    <EventCard key={ev.slug} event={ev} />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Time / Venue details card */}
          <div className="lg:col-span-1 space-y-6">
            
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2">Event Coordination</h3>
              
              <ul className="space-y-4 text-xs text-slate-650 dark:text-slate-400">
                <li className="flex items-center gap-3">
                  <CalendarDays className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider">Date</span>
                    <span className="font-bold text-slate-750 dark:text-slate-300">{formatDate(event.date)}</span>
                  </div>
                </li>
                
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider">Time</span>
                    <span className="font-bold text-slate-750 dark:text-slate-300">{event.time}</span>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[9px] uppercase tracking-wider">Venue</span>
                    <span className="font-bold text-slate-750 dark:text-slate-300">{event.venue}</span>
                  </div>
                </li>
              </ul>

              {/* RSVP Action */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-850">
                <RSVPButtonClient eventTitle={event.title} />
              </div>
            </div>

          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
