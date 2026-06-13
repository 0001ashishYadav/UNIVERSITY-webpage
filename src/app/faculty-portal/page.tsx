"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ui/ProtectedRoute";
import { 
  BookOpen, Users, ClipboardCheck, Send, Plus, 
  FlaskConical, CheckCircle2, ChevronRight, LogOut 
} from "lucide-react";
import { toast } from "react-hot-toast";
import { erpService } from "@/lib/services/erp.service";
import { noticesData } from "@/lib/data/notices";
import { Button } from "@/components/ui/Button";
import Link from "next/link";

interface StudentAttendanceRow {
  rollNo: string;
  name: string;
  status: "Present" | "Absent";
}

const DEMO_STUDENT_ROSTER: StudentAttendanceRow[] = [
  { rollNo: "BHU-CS-2023-001", name: "Abhishek Mishra", status: "Present" },
  { rollNo: "BHU-CS-2023-012", name: "Deepak Patel", status: "Present" },
  { rollNo: "BHU-CS-2023-024", name: "Neha Sharma", status: "Absent" },
  { rollNo: "BHU-CS-2023-042", name: "Akash Singhal", status: "Present" },
  { rollNo: "BHU-CS-2023-058", name: "Siddharth Verma", status: "Present" }
];

export default function FacultyPortalPage() {
  const { user, logout } = useAuth();
  
  const [courses, setCourses] = useState<string[]>([]);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [attendanceDate, setAttendanceDate] = useState(new Date().toISOString().split("T")[0]);
  const [roster, setRoster] = useState<StudentAttendanceRow[]>(DEMO_STUDENT_ROSTER);
  const [submitting, setSubmitting] = useState(false);

  // Load faculty details
  useEffect(() => {
    if (user && user.role === "faculty" && user.facultyDetails) {
      setCourses(user.facultyDetails.coursesTaught);
      setSelectedCourse(user.facultyDetails.coursesTaught[0] || "");
    }
  }, [user]);

  // Toggle student attendance status
  const handleToggleStatus = (rollNo: string) => {
    setRoster((prev) =>
      prev.map((row) =>
        row.rollNo === rollNo
          ? { ...row, status: row.status === "Present" ? "Absent" : "Present" }
          : row
      )
    );
  };

  // Submit attendance to ERP
  const handleSubmitAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCourse) {
      toast.error("Please select a course.");
      return;
    }

    setSubmitting(true);
    toast.loading("Uploading attendance registry to BHU ERP...", { id: "att" });

    try {
      const records = roster.map((student) => ({
        studentRoll: student.rollNo,
        courseCode: selectedCourse.split(":")[0],
        date: attendanceDate,
        status: student.status
      }));

      const res = await erpService.submitAttendanceRecord(records);
      if (res.success) {
        toast.success(res.message, { id: "att" });
      } else {
        toast.error("Failed to upload attendance records.", { id: "att" });
      }
    } catch (err) {
      toast.error("Error connecting to ERP systems.", { id: "att" });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ProtectedRoute allowedRoles={["faculty"]}>
      <div className="min-h-screen bg-slate-55 dark:bg-slate-950 pb-12 text-slate-800 dark:text-slate-200">
        
        {/* Portal Header */}
        <header className="bg-slate-900 text-white py-4 px-6 sticky top-0 z-30 shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-serif font-extrabold text-lg tracking-wider text-secondary">BHU Faculty Portal</span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-xs text-slate-300 hidden sm:inline-block">Logged in: {user?.name}</span>
              <button 
                onClick={logout}
                className="flex items-center gap-1 text-xs font-bold text-red-400 hover:text-red-300 transition-colors cursor-pointer"
              >
                <LogOut className="h-4 w-4" /> Log Out
              </button>
            </div>
          </div>
        </header>

        {/* Portal Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Profile Widget & Courses */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Faculty Info Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary" />
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-secondary shrink-0 shadow-md">
                  {/* Avatar fallback */}
                  <div className="w-full h-full bg-slate-100 dark:bg-slate-850 flex items-center justify-center text-primary font-bold text-lg uppercase">
                    {user?.name.split(" ").map(n => n[0]).join("")}
                  </div>
                </div>
                <div>
                  <h2 className="font-serif font-bold text-lg text-slate-800 dark:text-white leading-tight">{user?.name}</h2>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">ID: {user?.facultyDetails?.employeeId}</p>
                </div>
              </div>
              
              <div className="mt-6 space-y-3.5 text-xs border-t border-slate-100 dark:border-slate-800 pt-4">
                <div className="flex justify-between">
                  <span className="text-slate-500">Department</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350 capitalize">
                    {user?.facultyDetails?.department.replace("-", " ")}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Courses</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{courses.length} Classes</span>
                </div>
              </div>
            </div>

            {/* Courses Syllabus List */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-base text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary dark:text-secondary" /> Allocated Courses
              </h3>
              <div className="space-y-3">
                {courses.map((course, idx) => (
                  <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-lg flex justify-between items-center">
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{course.split(":")[0]}</p>
                      <p className="text-[10px] text-slate-500 mt-0.5">{course.split(":")[1]}</p>
                    </div>
                    <span className="text-[9px] bg-slate-200 dark:bg-slate-800 text-slate-650 px-2 py-0.5 rounded font-bold uppercase">
                      Active
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Department bulletins */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-4">Faculty Advisories</h3>
              <div className="space-y-3">
                {noticesData.filter(n => n.category === "general").slice(0, 3).map((notice, idx) => (
                  <a key={idx} href={notice.url} className="block group">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 group-hover:text-primary dark:group-hover:text-secondary line-clamp-2 transition-colors">
                      {notice.title}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-1">{notice.date}</p>
                  </a>
                ))}
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Attendance Roster Sheet & Research */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Attendance Upload module */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-base text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <ClipboardCheck className="h-5 w-5 text-primary dark:text-secondary" /> Daily Attendance Upload
              </h3>
              
              <form onSubmit={handleSubmitAttendance} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Select Course */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500">Target Lecture Course</label>
                    <select
                      value={selectedCourse}
                      onChange={(e) => setSelectedCourse(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary text-slate-800 dark:text-white"
                    >
                      {courses.map((c, i) => (
                        <option key={i} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  
                  {/* Date selection */}
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-500">Lecture Session Date</label>
                    <input
                      type="date"
                      value={attendanceDate}
                      onChange={(e) => setAttendanceDate(e.target.value)}
                      className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-primary text-slate-800 dark:text-white"
                    />
                  </div>
                </div>

                {/* Roster Table */}
                <div className="border border-slate-200 dark:border-slate-800 rounded-lg overflow-hidden mt-4">
                  <div className="bg-slate-50 dark:bg-slate-950 px-4 py-2 flex justify-between font-bold text-xs text-slate-550 border-b border-slate-200 dark:border-slate-800">
                    <span>Student Roster ({roster.length} Enrolled)</span>
                    <span>Attendance Status</span>
                  </div>
                  <div className="divide-y divide-slate-100 dark:divide-slate-800">
                    {roster.map((student) => (
                      <div key={student.rollNo} className="px-4 py-3 flex justify-between items-center text-xs">
                        <div>
                          <p className="font-bold text-slate-700 dark:text-slate-300">{student.name}</p>
                          <p className="text-[10px] text-slate-400 font-mono mt-0.5">{student.rollNo}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleToggleStatus(student.rollNo)}
                          className={`px-3 py-1.5 rounded-full font-bold text-[10px] uppercase transition-all ${
                            student.status === "Present"
                              ? "bg-green-150/70 text-green-700 dark:bg-green-950/20 dark:text-green-450 border border-green-200"
                              : "bg-red-50 text-red-650 dark:bg-red-950/20 dark:text-red-400 border border-red-200/50"
                          }`}
                        >
                          {student.status}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit Action */}
                <div className="flex justify-end pt-2">
                  <Button 
                    type="submit" 
                    disabled={submitting}
                    variant="primary"
                    className="flex items-center gap-1.5 font-bold text-xs"
                  >
                    <Send className="h-4 w-4" /> {submitting ? "Uploading Roster..." : "Lock Attendance Sheet"}
                  </Button>
                </div>
              </form>
            </div>

            {/* Research & Funding tracker */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-base text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <FlaskConical className="h-5 w-5 text-primary dark:text-secondary" /> Active Research Grants & Proposals
              </h3>
              
              <div className="space-y-4">
                <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/10 border border-emerald-200/40 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Scale-out Parallel Query Engines</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Sponsoring Agency: CSIR India | Code: RES-CS-2024</p>
                    <div className="text-xs font-bold text-primary dark:text-secondary mt-1.5">Grant Approved: ₹32 Lakhs</div>
                  </div>
                  <span className="bg-emerald-600 text-white font-bold text-[9px] px-2 py-0.5 rounded uppercase self-start sm:self-center">
                    Ongoing
                  </span>
                </div>
                
                <div className="p-4 bg-amber-50/50 dark:bg-amber-950/10 border border-amber-200/40 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                  <div>
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-200">Graph Neural Network Architectures for Cyber Defence</h4>
                    <p className="text-[10px] text-slate-500 mt-1">Sponsoring Agency: DST Quantum Mission | Code: RET-CS-2026</p>
                    <div className="text-xs font-bold text-primary dark:text-secondary mt-1.5">Proposed Funding: ₹1.2 Crore</div>
                  </div>
                  <span className="bg-amber-600 text-white font-bold text-[9px] px-2 py-0.5 rounded uppercase self-start sm:self-center">
                    Under Review
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
