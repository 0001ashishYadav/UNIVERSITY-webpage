"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useAuth } from "@/context/AuthContext";
import { 
  Menu, X, Sun, Moon, Search, ChevronDown, 
  GraduationCap, User, LogOut, BookOpen, 
  Award, Building2, MapPin, Landmark
} from "lucide-react";
import { Button } from "@/components/ui/Button"; // Let's build a simple custom Button later, or write clean classes.
import { departmentsData } from "@/lib/data/departments";

export default function Navbar({ onSearchTrigger }: { onSearchTrigger?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<"about" | "academics" | null>(null);
  
  const { theme, setTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close menus on page change
  useEffect(() => {
    setIsOpen(false);
    setActiveMegaMenu(null);
  }, [pathname]);

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const handleLinkClick = () => {
    setIsOpen(false);
    setActiveMegaMenu(null);
  };

  return (
    <>
      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-white/90 dark:bg-slate-900/90 shadow-md backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3" 
          : "bg-transparent py-5 text-white"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-2 group" onClick={handleLinkClick}>
              <div className="bg-primary p-2 rounded-lg text-white group-hover:scale-105 transition-transform duration-200">
                <Landmark className="h-6 w-6 text-secondary" />
              </div>
              <div>
                <span className={`block font-serif font-bold text-lg md:text-xl tracking-wide leading-tight ${
                  scrolled ? "text-primary dark:text-white" : "text-white"
                }`}>
                  BHU
                </span>
                <span className={`block text-[10px] tracking-widest uppercase font-semibold ${
                  scrolled ? "text-slate-500 dark:text-slate-400" : "text-slate-200"
                }`}>
                  Banaras Hindu University
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-6">
              {/* About Dropdown */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveMegaMenu("about")}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className={`flex items-center gap-1 font-medium text-sm transition-colors hover:text-secondary ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200" 
                    : "text-white hover:text-secondary-light"
                }`}>
                  About <ChevronDown className="h-4 w-4" />
                </button>
                
                {activeMegaMenu === "about" && (
                  <div className="absolute left-0 mt-2 w-72 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl py-4 grid grid-cols-1 gap-2 text-slate-800 dark:text-slate-200 animate-in fade-in slide-in-from-top-2 duration-200">
                    <Link href="/about" className="flex items-start gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors" onClick={handleLinkClick}>
                      <Building2 className="h-5 w-5 mt-0.5 text-primary" />
                      <div>
                        <div className="font-semibold text-sm">About the University</div>
                        <div className="text-xs text-slate-500">History, vision, and legacy since 1916</div>
                      </div>
                    </Link>
                    <Link href="/about/administration" className="flex items-start gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors" onClick={handleLinkClick}>
                      <User className="h-5 w-5 mt-0.5 text-primary" />
                      <div>
                        <div className="font-semibold text-sm">Leadership & Admin</div>
                        <div className="text-xs text-slate-500">Vice Chancellor, Deans, and Registrar</div>
                      </div>
                    </Link>
                    <Link href="/hostel" className="flex items-start gap-3 px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors" onClick={handleLinkClick}>
                      <Building2 className="h-5 w-5 mt-0.5 text-primary" />
                      <div>
                        <div className="font-semibold text-sm">Campus Hostels</div>
                        <div className="text-xs text-slate-500">Housing information and mess facilities</div>
                      </div>
                    </Link>
                  </div>
                )}
              </div>

              {/* Academics Mega Menu */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveMegaMenu("academics")}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className={`flex items-center gap-1 font-medium text-sm transition-colors hover:text-secondary ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200" 
                    : "text-white hover:text-secondary-light"
                }`}>
                  Academics <ChevronDown className="h-4 w-4" />
                </button>

                {activeMegaMenu === "academics" && (
                  <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-[700px] bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl p-6 grid grid-cols-3 gap-6 text-slate-800 dark:text-slate-200 animate-in fade-in slide-in-from-top-2 duration-200">
                    <div>
                      <h4 className="font-serif font-bold text-sm text-primary dark:text-secondary border-b pb-2 mb-3">Programs Offered</h4>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link href="/academics" className="hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            Overview of Studies
                          </Link>
                        </li>
                        <li>
                          <Link href="/academics/programs/bsc-cs" className="hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            B.Sc. Computer Science
                          </Link>
                        </li>
                        <li>
                          <Link href="/academics/programs/btech-cse" className="hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            B.Tech. Computer Science
                          </Link>
                        </li>
                        <li>
                          <Link href="/academics/programs/mbbs" className="hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            MBBS Program
                          </Link>
                        </li>
                        <li>
                          <Link href="/academics/programs/ba-llb" className="hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            B.A. LL.B. (Hons)
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-primary dark:text-secondary border-b pb-2 mb-3">Departments</h4>
                      <ul className="space-y-2 text-sm">
                        {departmentsData.slice(0, 5).map((dept) => (
                          <li key={dept.slug}>
                            <Link href={`/academics/departments/${dept.slug}`} className="hover:text-primary dark:hover:text-secondary transition-colors truncate block max-w-full" onClick={handleLinkClick}>
                              {dept.name.replace("Department of ", "")}
                            </Link>
                          </li>
                        ))}
                        <li>
                          <Link href="/academics" className="font-medium text-xs text-primary dark:text-secondary hover:underline" onClick={handleLinkClick}>
                            View All 15+ Departments →
                          </Link>
                        </li>
                      </ul>
                    </div>
                    <div>
                      <h4 className="font-serif font-bold text-sm text-primary dark:text-secondary border-b pb-2 mb-3">Quick Resources</h4>
                      <ul className="space-y-2 text-sm">
                        <li>
                          <Link href="/library" className="flex items-center gap-2 hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            <BookOpen className="h-4 w-4 text-slate-500" /> Sayaji Rao Library
                          </Link>
                        </li>
                        <li>
                          <Link href="/examination" className="flex items-center gap-2 hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            <Award className="h-4 w-4 text-slate-500" /> Exam Results & Schedule
                          </Link>
                        </li>
                        <li>
                          <Link href="/placement" className="flex items-center gap-2 hover:text-primary dark:hover:text-secondary transition-colors" onClick={handleLinkClick}>
                            <GraduationCap className="h-4 w-4 text-slate-500" /> Placements Cell
                          </Link>
                        </li>
                      </ul>
                    </div>
                  </div>
                )}
              </div>

              {/* Admissions Menu */}
              <Link href="/admissions" className={`font-medium text-sm transition-colors hover:text-secondary ${
                scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"
              }`}>
                Admissions
              </Link>

              {/* Research */}
              <Link href="/research" className={`font-medium text-sm transition-colors hover:text-secondary ${
                scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"
              }`}>
                Research
              </Link>

              {/* Faculty Directory */}
              <Link href="/faculty" className={`font-medium text-sm transition-colors hover:text-secondary ${
                scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"
              }`}>
                Faculty
              </Link>

              {/* Alumni */}
              <Link href="/alumni" className={`font-medium text-sm transition-colors hover:text-secondary ${
                scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"
              }`}>
                Alumni
              </Link>

              {/* News & Events */}
              <Link href="/news" className={`font-medium text-sm transition-colors hover:text-secondary ${
                scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"
              }`}>
                News
              </Link>
            </nav>

            {/* Utility Icons & Auth */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Search Bar Toggle */}
              <button 
                onClick={onSearchTrigger}
                className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                  scrolled ? "text-slate-700 dark:text-slate-200" : "text-white hover:text-slate-300"
                }`}
                aria-label="Search"
              >
                <Search className="h-5 w-5" />
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleTheme}
                className={`p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors ${
                  scrolled ? "text-slate-700 dark:text-slate-200" : "text-white hover:text-slate-300"
                }`}
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              {/* Auth Portal Button */}
              {isAuthenticated && user ? (
                <div className="relative group">
                  <button className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-sm font-medium ${
                    scrolled ? "text-slate-800 dark:text-white" : "text-white"
                  }`}>
                    <User className="h-4 w-4 text-primary" />
                    <span>{user.name.split(" ")[0]}</span>
                    <ChevronDown className="h-4 w-4" />
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-xl py-2 hidden group-hover:block animate-in fade-in duration-200">
                    <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800">
                      <p className="text-xs text-slate-500 font-semibold uppercase tracking-wider">{user.role} portal</p>
                      <p className="text-sm font-semibold truncate text-slate-800 dark:text-white">{user.name}</p>
                    </div>
                    <Link href={`/${user.role}-portal`} className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                      My Dashboard
                    </Link>
                    {user.role === "admin" && (
                      <Link href="/admin" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors">
                        Admin Console
                      </Link>
                    )}
                    <button 
                      onClick={logout}
                      className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors border-t border-slate-100 dark:border-slate-800"
                    >
                      <LogOut className="h-4 w-4" /> Log Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link href="/login">
                  <Button className="bg-primary hover:bg-primary-dark text-white text-xs border border-transparent flex items-center gap-1.5 px-4 py-2 shadow-md hover:shadow-lg transition-all">
                    <User className="h-4 w-4 text-secondary" /> Login Portal
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Navigation Toggle */}
            <div className="flex items-center lg:hidden gap-3">
              <button 
                onClick={onSearchTrigger}
                className={`p-2 rounded-full transition-colors ${scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"}`}
              >
                <Search className="h-5 w-5" />
              </button>
              
              <button 
                onClick={toggleTheme}
                className={`p-2 rounded-full transition-colors ${scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"}`}
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg transition-colors ${scrolled ? "text-slate-700 dark:text-slate-200" : "text-white"}`}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <div className="lg:hidden fixed inset-0 top-[60px] bg-slate-950/40 backdrop-blur-sm z-40" onClick={() => setIsOpen(false)}>
            <div 
              className="absolute top-0 right-0 w-[280px] h-screen bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 p-6 flex flex-col gap-6 text-slate-800 dark:text-slate-200 overflow-y-auto animate-in slide-in-from-right duration-300"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Links */}
              <div className="flex flex-col gap-4">
                <h3 className="font-serif font-bold text-sm text-slate-400 uppercase tracking-widest border-b pb-2 mb-2">Navigation</h3>
                
                <Link href="/" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Home
                </Link>
                <Link href="/about" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  About BHU
                </Link>
                <Link href="/about/administration" className="font-medium hover:text-primary dark:hover:text-secondary py-1 pl-4 border-l border-slate-200 dark:border-slate-800" onClick={handleLinkClick}>
                  Administration
                </Link>
                <Link href="/academics" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Academics & Study
                </Link>
                <Link href="/admissions" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Admissions
                </Link>
                <Link href="/research" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Research Overview
                </Link>
                <Link href="/faculty" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Faculty Directory
                </Link>
                <Link href="/placement" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Placement Cell
                </Link>
                <Link href="/alumni" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Alumni Network
                </Link>
                <Link href="/library" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Sayaji Rao Library
                </Link>
                <Link href="/news" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Campus News & Events
                </Link>
                <Link href="/contact" className="font-medium hover:text-primary dark:hover:text-secondary py-1" onClick={handleLinkClick}>
                  Contact Directory
                </Link>
              </div>

              {/* Portal access */}
              <div className="flex flex-col gap-4 border-t border-slate-200 dark:border-slate-800 pt-6">
                {isAuthenticated && user ? (
                  <>
                    <div className="flex items-center gap-2 mb-2">
                      <div className="bg-slate-100 dark:bg-slate-800 p-1.5 rounded-full">
                        <User className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs text-slate-500 font-semibold">{user.role.toUpperCase()}</div>
                        <div className="text-sm font-bold truncate max-w-[180px]">{user.name}</div>
                      </div>
                    </div>
                    <Link href={`/${user.role}-portal`} className="block w-full text-center bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-sm font-semibold py-2.5 rounded-lg" onClick={handleLinkClick}>
                      My Dashboard
                    </Link>
                    {user.role === "admin" && (
                      <Link href="/admin" className="block w-full text-center bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-sm font-semibold py-2.5 rounded-lg" onClick={handleLinkClick}>
                        Admin Panel
                      </Link>
                    )}
                    <button 
                      onClick={() => { logout(); handleLinkClick(); }}
                      className="w-full text-center bg-red-50 dark:bg-red-950/20 text-red-600 text-sm font-semibold py-2.5 rounded-lg border border-red-200 dark:border-red-900/50 flex items-center justify-center gap-2"
                    >
                      <LogOut className="h-4 w-4" /> Log Out
                    </button>
                  </>
                ) : (
                  <Link href="/login" className="w-full" onClick={handleLinkClick}>
                    <button className="w-full text-center bg-primary hover:bg-primary-dark text-white text-sm font-semibold py-2.5 rounded-lg shadow-md flex items-center justify-center gap-2">
                      <User className="h-4 w-4 text-secondary" /> Login Portal
                    </button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
