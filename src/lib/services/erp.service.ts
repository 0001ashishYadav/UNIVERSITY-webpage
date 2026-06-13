export interface ERPStudentProfile {
  rollNo: string;
  name: string;
  semester: string;
  department: string;
  attendance: { courseCode: string; courseName: string; attended: number; total: number }[];
  libraryDues: { bookTitle: string; dueDate: string; fine: number }[];
  hallTicketUrl?: string;
}

export const erpService = {
  getStudentProfile: async (rollNo: string): Promise<ERPStudentProfile> => {
    await new Promise((resolve) => setTimeout(resolve, 500));
    return {
      rollNo,
      name: "Akash Singhal",
      semester: "VI Semester",
      department: "Department of Computer Science",
      attendance: [
        { courseCode: "CS-301", courseName: "Data Structures & Algorithms", attended: 36, total: 40 },
        { courseCode: "CS-302", courseName: "Database Management Systems", attended: 28, total: 38 },
        { courseCode: "CS-303", courseName: "Web Technology", attended: 30, total: 32 },
        { courseCode: "CS-304", courseName: "Software Engineering", attended: 32, total: 36 }
      ],
      libraryDues: [
        { bookTitle: "Introduction to Algorithms by Cormen", dueDate: "2026-06-05", fine: 40 },
        { bookTitle: "Database System Concepts by Korth", dueDate: "2026-06-12", fine: 0 }
      ],
      hallTicketUrl: "/downloads/hall-ticket-june-2026.pdf"
    };
  },
  
  submitAttendanceRecord: async (records: { studentRoll: string; courseCode: string; date: string; status: "Present" | "Absent" }[]): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    return {
      success: true,
      message: `Attendance uploaded successfully for ${records.length} records.`
    };
  }
};
