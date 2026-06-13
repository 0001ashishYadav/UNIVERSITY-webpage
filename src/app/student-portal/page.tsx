"use client";

import React, { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import ProtectedRoute from "@/components/ui/ProtectedRoute";
import { 
  User, BookOpen, Clock, Calendar, AlertCircle, 
  CreditCard, Library, Home, LogOut, Download, CheckCircle2 
} from "lucide-react";
import { toast } from "react-hot-toast";
import { lmsService, LMSCourse } from "@/lib/services/lms.service";
import { erpService, ERPStudentProfile } from "@/lib/services/erp.service";
import { paymentService } from "@/lib/services/payment.service";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { ResponsiveContainer, PieChart, Pie, Cell, Legend, Tooltip } from "recharts";
import { Button } from "@/components/ui/Button";

export default function StudentPortalPage() {
  const { user, logout } = useAuth();
  
  const [mounted, setMounted] = useState(false);
  const [erpProfile, setErpProfile] = useState<ERPStudentProfile | null>(null);
  const [courses, setCourses] = useState<LMSCourse[]>([]);
  const [profileLoading, setProfileLoading] = useState(true);
  
  // Payment states
  const [paying, setPaying] = useState(false);
  const [feeStatus, setFeeStatus] = useState<"Due" | "Paid">("Due");
  const [feeAmount, setFeeAmount] = useState(15000);
  const [txnId, setTxnId] = useState<string | null>(null);

  // Set mounted state
  useEffect(() => {
    setMounted(true);
  }, []);

  // Fetch ERP Profile and LMS Courses
  useEffect(() => {
    if (user && user.role === "student") {
      const fetchData = async () => {
        try {
          const profile = await erpService.getStudentProfile(user.studentDetails?.rollNo || "");
          const lmsCourses = await lmsService.getStudentCourses(user.id);
          setErpProfile(profile);
          setCourses(lmsCourses);
          setFeeAmount(user.studentDetails?.feeDue || 15000);
        } catch (e) {
          toast.error("Failed to load student dashboard records.");
        } finally {
          setProfileLoading(false);
        }
      };
      fetchData();
    }
  }, [user]);

  const handlePayFees = async () => {
    setPaying(true);
    toast.loading("Initiating payment gateway secure connection...", { id: "pay" });

    try {
      const res = await paymentService.processFeePayment({
        studentId: user?.id || "",
        amount: feeAmount,
        feeType: "Semester Enrollment Fee",
        semester: user?.studentDetails?.semester || "VI Semester"
      });

      if (res.success) {
        setFeeStatus("Paid");
        setFeeAmount(0);
        setTxnId(res.transactionId);
        toast.success("Payment completed successfully! Fees updated.", { id: "pay" });
      } else {
        toast.error(res.error || "Payment failed. Please retry.", { id: "pay" });
      }
    } catch (e) {
      toast.error("An error occurred during transaction.", { id: "pay" });
    } finally {
      setPaying(false);
    }
  };

  if (profileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
          <p className="text-sm font-semibold text-slate-500">Loading student records...</p>
        </div>
      </div>
    );
  }

  // Attendance Chart data (average calculations)
  const totalAttended = erpProfile?.attendance.reduce((sum: number, item: any) => sum + item.attended, 0) || 0;
  const totalLectures = erpProfile?.attendance.reduce((sum: number, item: any) => sum + item.total, 0) || 0;
  const attendancePercentage = Number(((totalAttended / totalLectures) * 100).toFixed(1));
  const absentPercentage = Number((100 - attendancePercentage).toFixed(1));

  const attendanceData = [
    { name: "Attended Classes", value: attendancePercentage, color: "#8B0000" },
    { name: "Absent Classes", value: absentPercentage, color: "#cbd5e1" }
  ];

  return (
    <ProtectedRoute allowedRoles={["student"]}>
      <div className="min-h-screen bg-slate-55 dark:bg-slate-950 pb-12 text-slate-800 dark:text-slate-200">
        {/* Top Header portal bar */}
        <header className="bg-slate-900 text-white py-4 px-6 sticky top-0 z-30 shadow-md">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-serif font-extrabold text-lg tracking-wider text-secondary">BHU Student Portal</span>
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

        {/* Dashboard Frame */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Student Profile card */}
          <div className="lg:col-span-1 space-y-6">
            
            {/* Profile widget */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary" />
              <div className="flex items-center gap-4">
                <div className="relative h-16 w-16 rounded-full overflow-hidden border-2 border-secondary shrink-0 shadow-md">
                  <Image src={user?.avatar || ""} alt={user?.name || ""} fill className="object-cover" />
                </div>
                <div>
                  <h2 className="font-serif font-bold text-lg text-slate-800 dark:text-white leading-tight">{user?.name}</h2>
                  <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-1">Roll No: {user?.studentDetails?.rollNo}</p>
                </div>
              </div>
              <div className="mt-6 space-y-3.5 text-xs border-t border-slate-100 dark:border-slate-800 pt-4">
                <div className="flex justify-between">
                  <span className="text-slate-500">Degree Course</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{user?.studentDetails?.course}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Semester</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{user?.studentDetails?.semester}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Hostel Resident</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-350">{user?.studentDetails?.hostelName || "N/A"}</span>
                </div>
              </div>
            </div>

            {/* Attendance Donut Chart widget */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm flex flex-col items-center">
              <h3 className="font-serif font-bold text-base text-slate-800 dark:text-white self-start mb-4">Class Attendance</h3>
              <div className="w-full h-48 relative flex items-center justify-center">
                {mounted ? (
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={attendanceData}
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={70}
                        paddingAngle={3}
                        dataKey="value"
                      >
                        {attendanceData.map((entry: any, index: number) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `${value}%`} />
                    </PieChart>
                  </ResponsiveContainer>
                ) : (
                  <div className="h-full w-full bg-slate-100 dark:bg-slate-800 rounded animate-pulse" />
                )}
                {/* Center text */}
                <div className="absolute text-center">
                  <div className="text-2xl font-extrabold text-primary dark:text-secondary">{attendancePercentage}%</div>
                  <div className="text-[9px] font-semibold text-slate-400 uppercase tracking-widest">Average</div>
                </div>
              </div>
              
              {/* Detailed Breakdown */}
              <div className="w-full space-y-2 mt-4">
                {erpProfile?.attendance.map((att: any, idx: number) => {
                  const pct = Math.round((att.attended / att.total) * 100);
                  return (
                    <div key={idx} className="flex justify-between text-xs items-center">
                      <span className="text-slate-500 truncate max-w-[150px]">{att.courseName}</span>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-slate-400">{att.attended}/{att.total}</span>
                        <span className={`font-semibold ${pct >= 75 ? "text-green-600" : "text-red-500 font-bold"}`}>
                          {pct}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (LMS & Payment widgets) */}
          <div className="lg:col-span-2 space-y-6">
            
            {/* Fees Payment Card */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-base text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-primary dark:text-secondary" /> Fee Status & Payment
              </h3>
              
              {feeStatus === "Due" ? (
                <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200/50 dark:border-amber-900/30 rounded-lg p-5 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div className="flex items-start gap-3">
                    <AlertCircle className="h-5 w-5 text-amber-600 mt-0.5 shrink-0" />
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200">Semester Enrollment Fees Outstanding</h4>
                      <p className="text-xs text-slate-500 mt-1">Pending dues for academic session {user?.studentDetails?.semester}.</p>
                      <div className="text-xl font-extrabold text-primary dark:text-secondary mt-2">₹{feeAmount.toLocaleString()}</div>
                    </div>
                  </div>
                  <Button 
                    variant="primary" 
                    disabled={paying} 
                    onClick={handlePayFees}
                    className="w-full sm:w-auto font-bold text-xs bg-primary hover:bg-primary-dark text-white shadow"
                  >
                    {paying ? "Connecting gateway..." : "Pay Dues Online"}
                  </Button>
                </div>
              ) : (
                <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200/55 dark:border-emerald-900/30 rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 mt-0.5 shrink-0" />
                    <div className="flex-grow">
                      <h4 className="text-sm font-bold text-emerald-900 dark:text-emerald-450">All Semester Fees Paid</h4>
                      <p className="text-xs text-slate-500 mt-1">Transaction completed on {new Date().toLocaleDateString()}.</p>
                      
                      {txnId && (
                        <div className="mt-3 bg-white dark:bg-slate-900 p-2.5 rounded border border-slate-200 dark:border-slate-800 flex justify-between items-center text-xs font-mono text-slate-500 dark:text-slate-400">
                          <span>Transaction ID: {txnId}</span>
                          <a 
                            href={`/receipts/receipt-${txnId}.pdf`}
                            onClick={(e) => { e.preventDefault(); toast.success("Mock Receipt downloaded successfully!"); }}
                            className="flex items-center gap-1.5 text-primary dark:text-secondary hover:underline font-bold text-[10px] uppercase font-sans"
                          >
                            <Download className="h-3.5 w-3.5" /> Receipt
                          </a>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* LMS & Courses schedules */}
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 shadow-sm">
              <h3 className="font-serif font-bold text-base text-slate-800 dark:text-white mb-4 flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-primary dark:text-secondary" /> Enrolled Courses & Study Materials
              </h3>
              
              <div className="space-y-6">
                {courses.map((course: any, idx: number) => (
                  <div key={idx} className="bg-slate-55 dark:bg-slate-950 border border-slate-202 dark:border-slate-850 p-4 rounded-xl">
                    <div className="flex justify-between items-start flex-col sm:flex-row gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
                      <div>
                        <span className="bg-slate-200 dark:bg-slate-800 text-slate-600 dark:text-slate-400 text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                          {course.code}
                        </span>
                        <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">{course.name}</h4>
                        <p className="text-xs text-slate-500 mt-0.5">Instructor: {course.instructor}</p>
                      </div>
                    </div>
                    
                    {/* Course Lectures and Assignments splits */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div>
                        <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Recent Materials</h5>
                        <ul className="space-y-1.5">
                          {course.lectures.map((lecture: any, lIdx: number) => (
                            <li key={lIdx} className="text-xs flex items-center justify-between text-slate-600 dark:text-slate-350">
                              <span className="truncate max-w-[160px]">• {lecture.title}</span>
                              <span className="text-[10px] text-slate-400">{lecture.date}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <div>
                        <h5 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500 mb-2">Assignments</h5>
                        <ul className="space-y-1.5">
                          {course.assignments.map((asgn: any, aIdx: number) => (
                            <li key={aIdx} className="text-xs flex items-center justify-between text-slate-655 dark:text-slate-350">
                              <span className="truncate max-w-[140px]">• {asgn.title}</span>
                              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${
                                asgn.status === "Submitted" 
                                  ? "bg-green-100 text-green-700 dark:bg-green-950/20 dark:text-green-450" 
                                  : "bg-red-50 text-red-600 dark:bg-red-950/20"
                              }`}>
                                {asgn.status}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Grid for Library & Hostels quick info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Library Card */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                <h4 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-3 flex items-center gap-2 border-b pb-2">
                  <Library className="h-4.5 w-4.5 text-primary dark:text-secondary" /> Library Checkouts
                </h4>
                
                {erpProfile && erpProfile.libraryDues.length > 0 ? (
                  <div className="space-y-3">
                    {erpProfile.libraryDues.map((book: any, bIdx: number) => (
                      <div key={bIdx} className="text-xs flex justify-between items-start gap-2">
                        <div>
                          <p className="font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{book.bookTitle}</p>
                          <p className="text-[10px] text-slate-450 mt-0.5">Due: {formatDate(book.dueDate)}</p>
                        </div>
                        {book.fine > 0 ? (
                          <span className="bg-red-100 text-red-700 font-bold px-2 py-0.5 rounded text-[10px]">
                            Fine: ₹{book.fine}
                          </span>
                        ) : (
                          <span className="bg-slate-100 dark:bg-slate-800 text-slate-500 px-2 py-0.5 rounded text-[10px]">
                            Active
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500">No books checked out.</p>
                )}
              </div>

              {/* Hostel Status */}
              <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-5 shadow-sm">
                <h4 className="font-serif font-bold text-sm text-slate-800 dark:text-white mb-3 flex items-center gap-2 border-b pb-2">
                  <Home className="h-4.5 w-4.5 text-primary dark:text-secondary" /> Hostel Residency
                </h4>
                <div className="text-xs space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-450">Allotted Hostel</span>
                    <span className="font-semibold text-slate-800 dark:text-slate-300">{user?.studentDetails?.hostelName || "None"}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-450">Room Number</span>
                    <span className="font-semibold text-slate-850 dark:text-slate-300">Room 240, Block B</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-450">Warden Name</span>
                    <span className="font-semibold text-slate-850 dark:text-slate-300">Prof. R. K. Sen</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-450">Mess Status</span>
                    <span className="font-bold text-emerald-600">Active</span>
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>
      </div>
    </ProtectedRoute>
  );
}
