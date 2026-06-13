import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { programsData } from "@/lib/data/programs";
import { departmentsData } from "@/lib/data/departments";
import { Clock, Users, CreditCard, Award, ArrowLeft, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import ProgramApplyBtn from "./ProgramApplyBtn"; // Client button for apply actions

interface ProgramDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return programsData.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: ProgramDetailPageProps): Promise<Metadata> {
  const program = programsData.find((p) => p.slug === params.slug);
  if (!program) return {};

  return {
    title: `${program.name} | Degree Programs`,
    description: `Duration: ${program.duration}. Eligibility: ${program.eligibility}.`,
  };
}

export default function ProgramDetailPage({ params }: ProgramDetailPageProps) {
  const program = programsData.find((p) => p.slug === params.slug);

  if (!program) {
    notFound();
  }

  const dept = departmentsData.find((d) => d.slug === program.departmentSlug);

  const breadcrumbs = [
    { label: "Academics", href: "/academics" },
    { label: program.name }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Core details (takes 2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            <Link href="/academics" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-secondary hover:underline">
              <ArrowLeft className="h-4 w-4" /> Back to Academics
            </Link>

            <div className="space-y-4">
              <span className="bg-primary text-white text-[9px] font-bold px-2.5 py-0.5 rounded uppercase tracking-wider">
                {program.degreeType} Degree
              </span>
              <h1 className="font-serif font-black text-2xl sm:text-3xl md:text-4xl text-slate-855 dark:text-white leading-tight">
                {program.name}
              </h1>
              {dept && (
                <Link 
                  href={`/academics/departments/${dept.slug}`}
                  className="text-xs font-semibold text-slate-500 hover:text-primary dark:hover:text-secondary hover:underline"
                >
                  Under {dept.name}
                </Link>
              )}
            </div>

            {/* Curriculum Highlights */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 md:p-8 space-y-4 shadow-sm">
              <h3 className="font-serif font-bold text-xl text-slate-855 dark:text-white border-b pb-2 flex items-center gap-2">
                <Award className="h-5 w-5 text-primary" /> Key Curriculum Syllabus Modules
              </h3>
              
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs md:text-sm text-slate-600 dark:text-slate-400">
                {program.highlights.map((highlight, idx) => (
                  <li key={idx} className="bg-slate-55 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 p-3 rounded-lg flex items-start gap-2">
                    <span className="text-primary dark:text-secondary mt-0.5 font-bold">•</span>
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: Key facts / actions */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Quick Metrics */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2">Program Quick Facts</h3>
              
              <ul className="space-y-4 text-xs text-slate-600 dark:text-slate-400">
                <li className="flex items-center gap-3">
                  <Clock className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-450 block text-[9px] uppercase tracking-wider">Duration</span>
                    <span className="font-bold text-slate-750 dark:text-slate-350">{program.duration}</span>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-450 block text-[9px] uppercase tracking-wider">Seats Intake</span>
                    <span className="font-bold text-slate-750 dark:text-slate-350">{program.seats} Intake</span>
                  </div>
                </li>

                <li className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-450 block text-[9px] uppercase tracking-wider">Tuition Fees</span>
                    <span className="font-bold text-slate-750 dark:text-slate-350">{program.fees}</span>
                  </div>
                </li>
              </ul>

              {/* Admission Eligibility Checklist */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-850 space-y-2 text-xs">
                <span className="text-slate-450 block text-[9px] uppercase tracking-wider font-bold">Eligibility Criteria</span>
                <p className="leading-relaxed text-slate-600 dark:text-slate-400 font-semibold">
                  {program.eligibility}
                </p>
              </div>

              {/* Apply Action Button */}
              <div className="pt-4 border-t border-slate-100 dark:border-slate-850">
                <ProgramApplyBtn programName={program.name} />
              </div>
            </div>

          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
