export interface LMSCourse {
  code: string;
  name: string;
  instructor: string;
  syllabusUrl?: string;
  lectures: { title: string; date: string; fileUrl: string }[];
  assignments: { id: string; title: string; deadline: string; status: "Pending" | "Submitted" }[];
}

export const lmsService = {
  getStudentCourses: async (studentId: string): Promise<LMSCourse[]> => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    return [
      {
        code: "CS-301",
        name: "Data Structures & Algorithms",
        instructor: "Prof. S. K. Prasad",
        lectures: [
          { title: "Introduction to Trees & Binary Trees", date: "2026-05-10", fileUrl: "#" },
          { title: "Red-Black Trees & AVL Trees", date: "2026-05-18", fileUrl: "#" },
          { title: "Graph Traversals (BFS/DFS)", date: "2026-06-01", fileUrl: "#" }
        ],
        assignments: [
          { id: "a1", title: "Assignment 1: AVL Tree Balance Implementation", deadline: "2026-06-15", status: "Pending" },
          { id: "a2", title: "Assignment 2: Graph Shortest Path algorithms", deadline: "2026-06-25", status: "Pending" }
        ]
      },
      {
        code: "CS-302",
        name: "Database Management Systems",
        instructor: "Dr. Amit Sharma",
        lectures: [
          { title: "Relational Algebra & Calculus", date: "2026-05-12", fileUrl: "#" },
          { title: "Normal Forms (1NF, 2NF, 3NF, BCNF)", date: "2026-05-20", fileUrl: "#" },
          { title: "Transaction Concurrency Controls", date: "2026-06-04", fileUrl: "#" }
        ],
        assignments: [
          { id: "b1", title: "Assignment 1: Complex SQL Queries & Joins", deadline: "2026-05-25", status: "Submitted" },
          { id: "b2", title: "Assignment 2: B+ Tree Indexing simulation", deadline: "2026-06-18", status: "Pending" }
        ]
      }
    ];
  },

  submitAssignment: async (studentId: string, assignmentId: string, file: File): Promise<{ success: boolean; message: string }> => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return {
      success: true,
      message: `File '${file.name}' submitted successfully for assignment ${assignmentId}.`
    };
  }
};
