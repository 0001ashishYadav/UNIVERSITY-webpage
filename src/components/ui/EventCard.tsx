import React from "react";
import Link from "next/link";
import Image from "next/image";
import { CampusEvent } from "@/types";
import { CalendarDays, Clock, MapPin, ArrowRight } from "lucide-react";
import { formatDate } from "@/lib/utils";

export default function EventCard({ event }: { event: CampusEvent }) {
  // Extract month name and day number for a calendar badge style
  const evDate = new Date(event.date);
  const monthStr = evDate.toLocaleDateString("en-US", { month: "short" }).toUpperCase();
  const dayStr = evDate.toLocaleDateString("en-US", { day: "2-digit" });

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col h-full group relative">
      {/* Event Banner */}
      <div className="relative w-full h-44 bg-slate-100 dark:bg-slate-850 overflow-hidden shrink-0">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Calendar Badge */}
        <div className="absolute top-3 right-3 bg-white dark:bg-slate-950 rounded-lg shadow-md overflow-hidden text-center w-12 border border-slate-100 dark:border-slate-800 flex flex-col">
          <span className="bg-primary text-white text-[8px] font-bold py-0.5 tracking-wider block uppercase">
            {monthStr}
          </span>
          <span className="text-slate-800 dark:text-white text-base font-serif font-bold py-0.5 block leading-none">
            {dayStr}
          </span>
        </div>
        <div className="absolute top-3 left-3 bg-secondary text-slate-900 text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">
          {event.type}
        </div>
      </div>

      {/* Event Details */}
      <div className="p-5 flex-grow flex flex-col justify-between">
        <div>
          {/* Title */}
          <h3 className="font-serif font-bold text-base md:text-lg text-slate-800 dark:text-white group-hover:text-primary dark:group-hover:text-secondary transition-colors line-clamp-2 leading-snug mb-3">
            {event.title}
          </h3>

          {/* Time & Venue */}
          <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400 mb-4 pb-4 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-primary shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span className="line-clamp-1">{event.venue}</span>
            </div>
          </div>

          {/* Description */}
          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed">
            {event.description}
          </p>
        </div>

        {/* Read More */}
        <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-primary dark:text-secondary group-hover:underline">
          <span>Event Details & RSVP</span>
          <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
        </div>
      </div>

      {/* Link Overlay */}
      <Link href={`/events/${event.slug}`} className="absolute inset-0 z-10" aria-label={`View ${event.title}`} />
    </div>
  );
}
