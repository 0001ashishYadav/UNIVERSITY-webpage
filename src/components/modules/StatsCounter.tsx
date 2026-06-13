"use client";

import React, { useEffect, useState } from "react";
import { Users, GraduationCap, School, Landmark } from "lucide-react";

interface StatItem {
  label: string;
  value: number;
  suffix: string;
  icon: React.ElementType;
  description: string;
}

const STATS: StatItem[] = [
  {
    label: "Enrolled Students",
    value: 30000,
    suffix: "+",
    icon: Users,
    description: "Diverse student body from over 25 countries"
  },
  {
    label: "Faculty Members",
    value: 2000,
    suffix: "+",
    icon: GraduationCap,
    description: "Outstanding teachers and academic researchers"
  },
  {
    label: "Departments",
    value: 140,
    suffix: "+",
    icon: School,
    description: "Wide spectrum of academic divisions and institutes"
  },
  {
    label: "Years of Legacy",
    value: 110,
    suffix: "+",
    icon: Landmark,
    description: "Pioneering Indian higher education since 1916"
  }
];

export default function StatsCounter() {
  const [counts, setCounts] = useState<number[]>(STATS.map(() => 0));

  useEffect(() => {
    // Basic numerical animation on mount
    const durations = STATS.map((stat) => {
      const step = Math.ceil(stat.value / 40);
      return { target: stat.value, current: 0, step };
    });

    const interval = setInterval(() => {
      let completed = true;
      setCounts((prev) => {
        return prev.map((currVal, idx) => {
          const item = durations[idx];
          if (currVal < item.target) {
            completed = false;
            return Math.min(currVal + item.step, item.target);
          }
          return item.target;
        });
      });

      if (completed) {
        clearInterval(interval);
      }
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-br from-primary-dark via-primary to-primary-light text-white relative overflow-hidden">
      {/* Decorative backdrop blobs */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl -translate-x-12 -translate-y-12" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl translate-x-20 translate-y-20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div 
                key={idx}
                className="bg-white/5 border border-white/10 rounded-xl p-6 text-center hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1 group"
              >
                {/* Icon Wrapper */}
                <div className="bg-secondary/10 group-hover:bg-secondary/20 transition-colors h-14 w-14 rounded-full flex items-center justify-center mx-auto mb-4 text-secondary scale-100 group-hover:scale-110 transition-transform">
                  <Icon className="h-7 w-7" />
                </div>

                {/* Counter */}
                <div className="font-serif font-extrabold text-3xl md:text-4xl text-secondary mb-1">
                  {counts[idx].toLocaleString()}{stat.suffix}
                </div>

                {/* Label */}
                <div className="font-semibold text-sm text-white mb-2 uppercase tracking-wider">
                  {stat.label}
                </div>

                {/* Description */}
                <p className="text-xs text-slate-300 leading-relaxed max-w-[200px] mx-auto">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
