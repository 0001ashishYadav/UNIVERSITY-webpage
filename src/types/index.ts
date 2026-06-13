export interface ContactInfo {
  address: string;
  phone: string;
  email: string;
  mapUrl?: string;
  socials: {
    facebook?: string;
    twitter?: string;
    linkedin?: string;
    youtube?: string;
  };
}

export interface UniversityInfo {
  name: string;
  established: number;
  motto: string;
  mottoTranslation: string;
  nirfRank: number;
  naacGrade: string;
  contact: ContactInfo;
  aboutText: string;
  vision: string;
  mission: string;
}

export interface Department {
  slug: string;
  name: string;
  dean: string;
  facultyCount: number;
  programSlugs: string[];
  description: string;
  image: string;
  established: string;
}

export interface Program {
  slug: string;
  name: string;
  degreeType: "UG" | "PG" | "PhD";
  eligibility: string;
  duration: string;
  fees: string;
  seats: number;
  highlights: string[];
  departmentSlug: string;
}

export interface Faculty {
  slug: string;
  name: string;
  designation: string;
  departmentSlug: string;
  researchInterests: string[];
  publicationsCount: number;
  photo: string;
  email: string;
  office: string;
  phone: string;
  education: string[];
  recentPublications?: string[];
}

export interface NewsArticle {
  slug: string;
  title: string;
  category: "Academics" | "Research" | "Campus Life" | "Admissions" | "Sports";
  date: string;
  image: string;
  excerpt: string;
  content: string;
  author: string;
}

export interface CampusEvent {
  slug: string;
  title: string;
  date: string;
  time: string;
  venue: string;
  type: "Academic" | "Cultural" | "Sports" | "Workshop";
  registrationLink: string;
  description: string;
  image: string;
}

export interface Publication {
  title: string;
  authors: string;
  journal: string;
  year: number;
}

export interface FundedProject {
  title: string;
  agency: string;
  amount: string;
  duration: string;
  status: "Ongoing" | "Completed";
}

export interface ResearchCenter {
  slug: string;
  name: string;
  director: string;
  description: string;
  team: string[];
  publications: Publication[];
  fundedProjects: FundedProject[];
  image: string;
}

export interface Recruiter {
  name: string;
  logo: string;
}

export interface PlacementStatYear {
  year: string;
  placementRate: number;
  averagePackage: number;
  highestPackage: number;
}

export interface PlacementData {
  highestPackage: string;
  averagePackage: string;
  recruitmentRate: string;
  yearWiseStats: PlacementStatYear[];
  topRecruiters: Recruiter[];
}

export interface AlumniProfile {
  name: string;
  batch: string;
  designation: string;
  company: string;
  quote: string;
  image: string;
  achievement: string;
}

export interface Notice {
  id: string;
  title: string;
  category: "exam" | "admission" | "general";
  date: string;
  attachmentFlag: boolean;
  url: string;
  isUrgent?: boolean;
}

export interface Hostel {
  name: string;
  capacity: number;
  warden: string;
  facilities: string[];
  fees: string;
  image: string;
  type: "Boys" | "Girls";
}

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string;
}

// Authentication Types
export type UserRole = "student" | "faculty" | "admin";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  studentDetails?: {
    rollNo: string;
    course: string;
    semester: string;
    attendance: number; // percentage
    feeDue: number;
    hostelName?: string;
    libraryDues: number;
  };
  facultyDetails?: {
    employeeId: string;
    department: string;
    coursesTaught: string[];
  };
}
