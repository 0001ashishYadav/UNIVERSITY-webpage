import React from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { departmentsData } from "@/lib/data/departments";
import { programsData } from "@/lib/data/programs";
import { facultyData } from "@/lib/data/faculty";
import ProgramCard from "@/components/ui/ProgramCard";
import FacultyCard from "@/components/ui/FacultyCard";
import { Landmark, User, Calendar, BookOpen, Users, ArrowLeft } from "lucide-react";

interface DepartmentDetailPageProps {
  params: {
    slug: string;
  };
}

export async function generateStaticParams() {
  return departmentsData.map((d) => ({
    slug: d.slug,
  }));
}

export async function generateMetadata({ params }: DepartmentDetailPageProps): Promise<Metadata> {
  const dept = departmentsData.find((d) => d.slug === params.slug);
  if (!dept) return {};

  return {
    title: `${dept.name} | Academics`,
    description: dept.description,
    openGraph: {
      title: `${dept.name} | Academics`,
      description: dept.description,
      images: [{ url: dept.image }],
    },
  };
}

export default function DepartmentDetailPage({ params }: DepartmentDetailPageProps) {
  const dept = departmentsData.find((d) => d.slug === params.slug);

  if (!dept) {
    notFound();
  }

  // Filter programs and faculty
  const deptPrograms = programsData.filter((p) => p.departmentSlug === dept.slug);
  const deptFaculty = facultyData.filter((f) => f.departmentSlug === dept.slug);

  const breadcrumbs = [
    { label: "Academics", href: "/academics" },
    { label: dept.name }
  ];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
          
          <Link href="/academics" className="inline-flex items-center gap-1.5 text-xs font-bold text-primary dark:text-secondary hover:underline">
            <ArrowLeft className="h-4 w-4" /> Back to Academics
          </Link>

          {/* Banner Hero block */}
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm flex flex-col lg:flex-row relative">
            <div className="relative w-full lg:w-1/2 h-64 lg:h-auto bg-slate-100 dark:bg-slate-950 min-h-[250px]">
              <Image
                src={dept.image}
                alt={dept.name}
                fill
                className="object-cover"
                priority
              />
            </div>
            
            <div className="p-6 md:p-8 lg:w-1/2 space-y-6 flex flex-col justify-between">
              <div>
                <span className="text-xs font-semibold text-primary dark:text-secondary uppercase tracking-widest block mb-2">
                  Academic Wing
                </span>
                <h1 className="font-serif font-black text-2xl md:text-3xl text-slate-850 dark:text-white leading-tight">
                  {dept.name}
                </h1>
                <p className="text-xs md:text-sm text-slate-500 mt-4 leading-relaxed">
                  {dept.description}
                </p>
              </div>

              <div className="pt-6 border-t border-slate-100 dark:border-slate-850 grid grid-cols-2 gap-4 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <User className="h-4.5 w-4.5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[8px] uppercase tracking-wider">Dean of Department</span>
                    <span className="font-bold">{dept.dean}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4.5 w-4.5 text-primary shrink-0" />
                  <div>
                    <span className="text-slate-400 block text-[8px] uppercase tracking-wider">Established</span>
                    <span className="font-bold font-mono">{dept.established}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Programs Grid */}
          <div className="space-y-6">
            <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-850 dark:text-white flex items-center gap-2 border-b pb-3">
              <BookOpen className="h-6 w-6 text-primary dark:text-secondary" /> Study Programs Offered
            </h2>
            {deptPrograms.length === 0 ? (
              <p className="text-xs text-slate-500">No programs registered for this department currently.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {deptPrograms.map((prog) => (
                  <ProgramCard key={prog.slug} program={prog} />
                ))}
              </div>
            )}
          </div>

          {/* Faculty list */}
          <div className="space-y-6 pt-6">
            <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-855 dark:text-white flex items-center gap-2 border-b pb-3">
              <Users className="h-6 w-6 text-primary dark:text-secondary" /> Teaching Faculty
            </h2>
            {deptFaculty.length === 0 ? (
              <p className="text-xs text-slate-500">No teaching faculty members cataloged in this department.</p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {deptFaculty.map((fac) => (
                  <FacultyCard key={fac.slug} faculty={fac} />
                ))}
              </div>
            )}
          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
