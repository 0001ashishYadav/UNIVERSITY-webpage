import React from "react";
import { Award, BookOpen, Landmark, Calendar, ShieldCheck } from "lucide-react";

interface TimelineEvent {
  year: string;
  title: string;
  description: string;
  icon: React.ElementType;
}

const EVENTS: TimelineEvent[] = [
  {
    year: "1916",
    title: "Foundation of BHU",
    description: "Established by nationalist leader Pandit Madan Mohan Malaviya, along with Dr. Annie Besant and Sundar Lal, creating a unified residential university.",
    icon: Landmark
  },
  {
    year: "1927",
    title: "Establishment of Ayurveda Center",
    description: "Pioneering formal education in Indian medicine systems, launching Vikriti Vigyan research wings.",
    icon: BookOpen
  },
  {
    year: "1960",
    title: "Institute of Medical Sciences (IMS)",
    description: "Central medical college established on campus, connecting academic curricula with Sir Sunderlal Hospital.",
    icon: Award
  },
  {
    year: "1968",
    title: "Institute of Management Studies",
    description: "FMS-BHU was inaugurated to serve post-war economic management planning and corporate leadership.",
    icon: ShieldCheck
  },
  {
    year: "2012",
    title: "IIT Designation for IT-BHU",
    description: "The Institute of Technology (established in 1919) was formally designated as IIT-BHU by the Parliament of India.",
    icon: Award
  },
  {
    year: "2026",
    title: "Quantum Research Hub Launched",
    description: "Secured a major Central grant to establish the Center for Quantum Information & Simulation under the National Quantum Mission.",
    icon: Calendar
  }
];

export default function Timeline() {
  return (
    <div className="relative border-l border-slate-200 dark:border-slate-800 ml-4 md:ml-32 space-y-12 py-8">
      {EVENTS.map((event, idx) => {
        const Icon = event.icon;
        return (
          <div key={idx} className="relative group pl-8">
            {/* Year Bubble Desktop */}
            <div className="hidden md:flex absolute right-full top-0 mr-8 items-center justify-end w-24">
              <span className="font-serif font-extrabold text-lg text-primary dark:text-secondary bg-primary/5 dark:bg-secondary/5 px-3 py-1 rounded border border-primary/10 dark:border-secondary/10 shadow-sm">
                {event.year}
              </span>
            </div>

            {/* Timeline node */}
            <div className="absolute -left-5 top-0 bg-white dark:bg-slate-900 border-2 border-primary dark:border-secondary p-1.5 rounded-full z-10 text-primary dark:text-secondary group-hover:bg-primary dark:group-hover:bg-secondary group-hover:text-white transition-all duration-300">
              <Icon className="h-4.5 w-4.5 shrink-0" />
            </div>

            {/* Year Mobile only */}
            <span className="md:hidden inline-block font-serif font-extrabold text-sm text-primary dark:text-secondary bg-primary/5 dark:bg-secondary/5 px-2.5 py-0.5 rounded border border-primary/10 dark:border-secondary/10 mb-2">
              {event.year}
            </span>

            {/* Event Description Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm group-hover:shadow-md transition-shadow">
              <h3 className="font-serif font-bold text-base md:text-lg text-slate-800 dark:text-white mb-2 leading-tight">
                {event.title}
              </h3>
              <p className="text-xs md:text-sm text-slate-650 dark:text-slate-400 leading-relaxed">
                {event.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
