"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User, UserRole } from "@/types";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users data
const DEMO_USERS: Record<UserRole, User> = {
  student: {
    id: "std-101",
    name: "Akash Singhal",
    email: "student@bhu.ac.in",
    role: "student",
    avatar: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=150&h=150&q=80",
    studentDetails: {
      rollNo: "BHU-CS-2023-042",
      course: "B.Sc. (Hons) Computer Science",
      semester: "VI Semester",
      attendance: 86.8, // percentage
      feeDue: 15000,
      hostelName: "Lal Bahadur Shastri (LBS) Hostel",
      libraryDues: 40
    }
  },
  faculty: {
    id: "fac-201",
    name: "Prof. S. K. Prasad",
    email: "faculty@bhu.ac.in",
    role: "faculty",
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=150&h=150&q=80",
    facultyDetails: {
      employeeId: "EMP-CS-1998",
      department: "computer-science",
      coursesTaught: ["CS-301: Data Structures", "CS-311: Machine Learning"]
    }
  },
  admin: {
    id: "adm-301",
    name: "Dr. Sudhir K. Jain (Admin)",
    email: "admin@bhu.ac.in",
    role: "admin",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=150&h=150&q=80"
  }
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load session from localStorage on mount
    const savedUser = localStorage.getItem("bhu_auth_user");
    if (savedUser) {
      try {
        setUser(JSON.parse(savedUser));
      } catch (e) {
        console.error("Failed to parse saved user", e);
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 800));

    const demoUser = DEMO_USERS[role];
    if (demoUser && demoUser.email.toLowerCase() === email.toLowerCase()) {
      setUser(demoUser);
      localStorage.setItem("bhu_auth_user", JSON.stringify(demoUser));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bhu_auth_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
