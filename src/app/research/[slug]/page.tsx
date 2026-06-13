import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { researchData } from "@/lib/data/research";
import { User, Landmark, BookOpen, Calendar, ArrowLeft, Users } from "lucide-react";

interface ResearchDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return researchData.map((center) => ({
    slug: center.slug,
  }));
}

export async function generateMetadata({ params }: ResearchDetailPageProps): Promise<Metadata> {
  const center = researchData.find((c) => c.slug === params.slug);
  if (!center) return {};

  return {
    title: `${center.name} | Research Hub`,
    description: center.description,
    openGraph: {
      title: `${center.name} | Research Hub`,
      description: center.description,
      images: [{ url: center.image }],
    },
  };
}

export default function ResearchDetailPage({ params }: ResearchDetailPageProps) {
  const center = researchData.find((c) => c.slug === params.slug);

  if (!center) {
    notFound();
  }

  const breadcrumbs = [
    { label: "Research Overview", href: "/research" },
    { label: center.name }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          
          <Link href="/research" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-secondary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Research Overview
          </Link>

          {/* Banner Hero block */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col lg:flex-row relative">
            <div className="relative w-full lg:w-1/2 h-64 lg:h-auto bg-slate-100 dark:bg-slate-950 min-h-[250px]">
              <Image
                src={center.image}
                alt={center.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            <div className="p-6 md:p-8 lg:w-1/2 space-y-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-primary dark:text-secondary uppercase tracking-widest block mb-2">
                  Research Facility
                </span>
                <h1 className="font-serif font-black text-2xl md:text-3xl text-slate-850 dark:text-white leading-tight">
                  {center.name}
                </h1>
                <p className="text-xs md:text-sm text-slate-500 mt-4 leading-relaxed font-medium">
                  {center.description}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-150 dark:border-slate-850 grid grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-450">
                <div className="flex items-center gap-2">
                  <User className="h-4.5 w-4.5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[8px] uppercase tracking-wider">Director</span>
                    <span className="font-bold">{center.director}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Landmark className="h-4.5 w-4.5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[8px] uppercase tracking-wider">Active Grants</span>
                    <span className="font-bold">{center.fundedProjects.length} Projects</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Grid of details: Team list, Projects list, Publications list */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* Left: Team and Projects */}
            <div className="lg:col-span-1 space-y-6">
              {/* Team card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-2">
                  <Users className="h-4.5 w-4.5 text-primary" /> Key Research Team
                </h3>
                <ul className="space-y-3 text-xs leading-relaxed text-slate-650 dark:text-slate-400 font-semibold">
                  {center.team.map((member, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-primary">•</span>
                      <span>{member}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Projects card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-base text-slate-855 dark:text-white border-b pb-2 flex items-center gap-2">
                  <Landmark className="h-4.5 w-4.5 text-primary" /> Funded Projects
                </h3>
                <div className="space-y-4 text-xs">
                  {center.fundedProjects.map((project, idx) => (
                    <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-lg space-y-1.5">
                      <h4 className="font-bold text-slate-805 dark:text-slate-250 leading-snug">{project.title}</h4>
                      <p className="text-[10px] text-slate-450">Agency: {project.agency} | Value: {project.amount}</p>
                      <span className="inline-block bg-primary/10 text-primary dark:text-secondary font-bold text-[8px] px-1.5 py-0.2 rounded uppercase">
                        {project.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Selected Publications */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-2">
                  <BookOpen className="h-4.5 w-4.5 text-primary" /> Featured Publications
                </h3>
                <div className="space-y-4">
                  {center.publications.map((pub, idx) => (
                    <div key={idx} className="p-4 bg-slate-55 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-xl text-xs space-y-1">
                      <p className="font-bold text-slate-800 dark:text-slate-250">&ldquo;{pub.title}&rdquo;</p>
                      <p className="text-[10px] text-slate-450 font-medium">Authors: {pub.authors} | Journal: {pub.journal} ({pub.year})</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
