import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { facultyData } from "@/lib/data/faculty";
import { departmentsData } from "@/lib/data/departments";
import { Mail, Phone, MapPin, GraduationCap, FileText, Bookmark, ArrowLeft } from "lucide-react";

interface FacultyDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return facultyData.map((f) => ({
    slug: f.slug,
  }));
}

export async function generateMetadata({ params }: FacultyDetailPageProps): Promise<Metadata> {
  const faculty = facultyData.find((f) => f.slug === params.slug);
  if (!faculty) return {};

  return {
    title: `${faculty.name} | Faculty Profile`,
    description: `${faculty.designation} at BHU. Research interests: ${faculty.researchInterests.join(", ")}.`,
    openGraph: {
      title: `${faculty.name} | Faculty Profile`,
      description: `${faculty.designation} at BHU.`,
      images: [{ url: faculty.photo }],
    },
  };
}

export default function FacultyDetailPage({ params }: FacultyDetailPageProps) {
  const faculty = facultyData.find((f) => f.slug === params.slug);

  if (!faculty) {
    notFound();
  }

  const dept = departmentsData.find((d) => d.slug === faculty.departmentSlug);

  const breadcrumbs = [
    { label: "Faculty Directory", href: "/faculty" },
    { label: faculty.name }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
          <Link href="/faculty" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-secondary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Faculty Directory
          </Link>

          {/* Profile Header Block */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary" />

            {/* Profile Photo */}
            <div className="relative h-48 w-48 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-slate-800 mx-auto md:mx-0 shadow">
              <Image
                src={faculty.photo}
                alt={faculty.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Core Info */}
            <div className="flex-grow space-y-4 w-full">
              <div>
                <span className="text-xs font-semibold text-primary dark:text-secondary uppercase tracking-widest block mb-1">
                  {faculty.designation}
                </span>
                <h1 className="font-serif font-black text-2xl md:text-3xl text-slate-850 dark:text-white leading-tight">
                  {faculty.name}
                </h1>
                {dept && (
                  <Link 
                    href={`/academics/departments/${dept.slug}`}
                    className="text-xs font-medium text-slate-500 hover:text-primary dark:hover:text-secondary hover:underline mt-1.5 inline-block"
                  >
                    {dept.name}
                  </Link>
                )}
              </div>

              {/* Research Tags */}
              <div className="flex gap-2 flex-wrap">
                {faculty.researchInterests.map((interest, idx) => (
                  <span 
                    key={idx}
                    className="bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-800 text-[10px] text-slate-650 dark:text-slate-400 px-2.5 py-1 rounded-full font-bold uppercase"
                  >
                    {interest}
                  </span>
                ))}
              </div>

              {/* Contacts */}
              <div className="pt-4 border-t border-slate-105 dark:border-slate-850 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <Mail className="h-4.5 w-4.5 text-primary shrink-0" />
                  <span>{faculty.email}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Phone className="h-4.5 w-4.5 text-primary shrink-0" />
                  <span>{faculty.phone}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-4.5 w-4.5 text-primary shrink-0" />
                  <span>{faculty.office}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Detailed sections */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left Column: Education details */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-2">
                  <GraduationCap className="h-4.5 w-4.5 text-primary" /> Educational Profile
                </h3>
                <ul className="space-y-3 text-xs leading-relaxed text-slate-650 dark:text-slate-400">
                  {faculty.education.map((edu, idx) => (
                    <li key={idx} className="flex gap-2 items-start">
                      <span className="text-primary mt-0.5">•</span>
                      <span>{edu}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Publications */}
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
                <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-2">
                  <FileText className="h-4.5 w-4.5 text-primary" /> Selected Publications ({faculty.publicationsCount} Total)
                </h3>
                
                {faculty.recentPublications && faculty.recentPublications.length > 0 ? (
                  <div className="space-y-4">
                    {faculty.recentPublications.map((pub, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-lg text-xs leading-relaxed">
                        <p className="font-semibold text-slate-800 dark:text-slate-200">{pub.split(",")[0]}</p>
                        <p className="text-[10px] text-slate-500 mt-1">{pub.split(",").slice(1).join(",")}</p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">Publication registries are currently loading from central repositories...</p>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
