"use client";

import React, { useState } from "react";
import PublicLayout from "@/components/layout/PublicLayout";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { noticesData } from "@/lib/data/notices";
import { FileText, Download, Calendar, Search, Award, ShieldCheck } from "lucide-react";
import { formatDate } from "@/lib/utils";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";

interface ExamResultRow {
  rollNo: string;
  studentName: string;
  course: string;
  cgpa: number;
  status: "Pass" | "Fail";
}

const DUMMY_RESULTS: ExamResultRow[] = [
  { rollNo: "BHU-CS-2023-042", studentName: "Akash Singhal", course: "B.Sc. Hons Computer Science", cgpa: 9.4, status: "Pass" },
  { rollNo: "BHU-CS-2023-011", studentName: "Aarav Sharma", course: "B.Sc. Hons Computer Science", cgpa: 8.8, status: "Pass" },
  { rollNo: "BHU-CS-2023-025", studentName: "Rohan Gupta", course: "B.Sc. Hons Computer Science", cgpa: 7.2, status: "Pass" },
  { rollNo: "BHU-CS-2023-036", studentName: "Priyanka Verma", course: "B.Sc. Hons Computer Science", cgpa: 9.1, status: "Pass" }
];

export default function ExaminationPage() {
  const [searchRoll, setSearchRoll] = useState("");
  const [activeResult, setActiveResult] = useState<ExamResultRow | null>(null);

  const handleResultSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchRoll.trim()) return;

    const res = DUMMY_RESULTS.find((r) => r.rollNo.toLowerCase() === searchRoll.trim().toLowerCase());
    if (res) {
      setActiveResult(res);
      toast.success("Exam record found!");
    } else {
      setActiveResult(null);
      toast.error("Roll number not found. Try 'BHU-CS-2023-042' for testing.");
    }
  };

  const examNotices = noticesData.filter((n) => n.category === "exam");
  const breadcrumbs = [{ label: "Examinations" }];

  return (
    <PublicLayout>
      <div className="bg-slate-50 dark:bg-slate-950 pt-20">
        <Breadcrumb items={breadcrumbs} />

        {/* Banner */}
        <div className="bg-gradient-to-r from-primary to-primary-dark text-white py-16 px-4">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-serif font-black text-3xl md:text-5xl leading-tight">Examinations Division</h1>
            <p className="text-sm text-slate-200">
              Check semester schedules, read academic notifications, search results, or download hall tickets.
            </p>
          </div>
        </div>

        {/* Main Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
          
          {/* Left Column: Schedules & Results (takes 2 cols) */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Online Result Portal Search */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-850 dark:text-white flex items-center gap-2">
                <Award className="h-6 w-6 text-primary dark:text-secondary" /> Online Results Query
              </h2>
              <div className="h-0.5 w-12 bg-primary dark:bg-secondary" />
              
              <p className="text-xs text-slate-500 leading-relaxed">
                Enter your university roll number to view individual grade details and CGPA. For demo queries, search <code className="font-mono bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 rounded text-primary font-bold">BHU-CS-2023-042</code>.
              </p>

              <form onSubmit={handleResultSearch} className="flex gap-3 text-xs">
                <input
                  type="text"
                  required
                  placeholder="Enter Roll Number"
                  value={searchRoll}
                  onChange={(e) => setSearchRoll(e.target.value)}
                  className="flex-grow bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-2.5 focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-white"
                />
                <Button type="submit" variant="primary" className="font-bold">Search Grades</Button>
              </form>

              {activeResult && (
                <div className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl p-5 space-y-3.5 text-xs animate-in fade-in duration-200">
                  <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white border-b pb-2">Result Card Details</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <span className="text-slate-550">Student Name</span>
                      <p className="font-bold mt-0.5 text-slate-750 dark:text-white">{activeResult.studentName}</p>
                    </div>
                    <div>
                      <span className="text-slate-550">Roll Number</span>
                      <p className="font-bold mt-0.5 font-mono text-slate-750 dark:text-white">{activeResult.rollNo}</p>
                    </div>
                    <div>
                      <span className="text-slate-550">Course Program</span>
                      <p className="font-bold mt-0.5 text-slate-750 dark:text-white">{activeResult.course}</p>
                    </div>
                    <div>
                      <span className="text-slate-550">SGPA / CGPA</span>
                      <p className="font-bold mt-0.5 text-primary dark:text-secondary text-sm">{activeResult.cgpa}</p>
                    </div>
                  </div>
                  <div className="pt-2 flex justify-between items-center border-t border-slate-200 dark:border-slate-800">
                    <span className="bg-green-100 text-green-700 font-bold px-2 py-0.5 rounded text-[10px] uppercase">{activeResult.status}</span>
                    <button 
                      onClick={() => toast.success("Mock Grade Sheet downloaded successfully!")}
                      className="flex items-center gap-1.5 text-primary dark:text-secondary hover:underline font-bold text-[10px] uppercase"
                    >
                      <Download className="h-4 w-4" /> Download Marks Sheet
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Exam Schedules and bulletins */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 md:p-8 shadow-sm space-y-6">
              <h2 className="font-serif font-bold text-xl md:text-2xl text-slate-850 dark:text-white">Active Examination Bulletins</h2>
              <div className="h-0.5 w-12 bg-primary dark:bg-secondary" />
              
              <div className="space-y-4">
                {examNotices.map((notice) => (
                  <div 
                    key={notice.id}
                    className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg flex justify-between items-center text-xs"
                  >
                    <div className="flex gap-3">
                      <div className="bg-primary/5 p-2 rounded shrink-0 text-primary dark:text-secondary">
                        <FileText className="h-4.5 w-4.5" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-800 dark:text-slate-200 line-clamp-1">{notice.title}</h4>
                        <div className="flex items-center gap-2 text-[10px] text-slate-500 mt-1">
                          <Calendar className="h-3.5 w-3.5 text-primary" /> {formatDate(notice.date)}
                        </div>
                      </div>
                    </div>
                    <a 
                      href={notice.url}
                      onClick={(e) => { e.preventDefault(); toast.success("Mock PDF download initiated."); }}
                      className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-slate-500 hover:text-primary dark:hover:text-secondary"
                    >
                      <Download className="h-4 w-4" />
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right Column: Download Hall tickets */}
          <div className="lg:col-span-1 space-y-6">
            
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm space-y-4">
              <h3 className="font-serif font-bold text-base text-slate-850 dark:text-white border-b pb-2 flex items-center gap-1.5">
                <ShieldCheck className="h-4.5 w-4.5 text-primary" /> Admit Cards & Hall Tickets
              </h3>
              <p className="text-xs text-slate-500 leading-relaxed">
                Eligible students who have cleared semester enrollment dues can generate and print their June 2026 Examination Hall tickets.
              </p>
              <Button
                onClick={() => toast.success("Hall Ticket generated! Download started.")}
                variant="outline"
                className="w-full font-bold flex items-center justify-center gap-1.5 text-xs py-2.5"
              >
                <Download className="h-4 w-4" /> Download June 2026 Ticket
              </Button>
            </div>

          </div>

        </div>
      </div>
    </PublicLayout>
  );
}
