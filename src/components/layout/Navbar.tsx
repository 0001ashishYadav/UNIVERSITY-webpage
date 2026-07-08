"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useAuth } from "@/context/AuthContext";
import { 
  Menu, X, Sun, Moon, Search, ChevronDown, 
  GraduationCap, User, LogOut, BookOpen, 
  Award, Building2, Landmark
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { departmentsData } from "@/lib/data/departments";
import AnnouncementTicker from "@/components/modules/AnnouncementTicker";

// Custom detailed SVG emblem representing the BHU academic crest
const UniversityCrest = () => (
  <svg className="h-9 w-9 text-secondary transition-transform duration-300" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
    {/* Outer circle border */}
    <circle cx="50" cy="50" r="46" stroke="currentColor" strokeWidth="2.5" />
    <circle cx="50" cy="50" r="41" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" opacity="0.8" />
    
    {/* Radiating sun/light lines in the background */}
    <path d="M50 12V22M50 78V88M12 50H22M78 50H88M23 23L30 30M70 70L77 77M23 77L30 70M70 23L77 30" stroke="currentColor" strokeWidth="1.5" opacity="0.4" />

    {/* Temple Spire / Shikhar (representing Kashi Vishwanath temple) */}
    {/* Flag on top */}
    <path d="M50 15V26M50 15L59 20L50 25" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
    {/* Spire stack details */}
    <path d="M46 28H54L55 35H45L46 28Z" fill="currentColor" />
    <path d="M44 37H56L57 45H43L44 37Z" fill="currentColor" />
    <path d="M42 47H58L59 56H41L42 47Z" fill="currentColor" />
    {/* Temple Base */}
    <path d="M38 58H62V65H38V58Z" fill="currentColor" />
    <path d="M40 65H60V68H40V65Z" fill="currentColor" />

    {/* Open Book (representing learning/knowledge) */}
    <path d="M30 78C38 78 45 81 50 84C55 81 62 78 70 78V70C62 70 55 73 50 76C45 73 38 70 30 70V78Z" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
    {/* Book lines */}
    <path d="M34 73H44M34 75H44M56 73H66M56 75H66" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
  </svg>
);

export default function Navbar({ onSearchTrigger }: { onSearchTrigger?: () => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<"about" | "academics" | null>(null);
  
  const { theme, setTheme } = useTheme();
  const { user, logout, isAuthenticated } = useAuth();
  const pathname = usePathname();
  const isHomePage = pathname === "/";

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
      <header className={`fixed top-0 left-0 w-full z-50 flex flex-col transition-all duration-500 ease-in-out ${
        scrolled 
          ? "bg-white/95 dark:bg-slate-950/95 shadow-lg backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 py-3" 
          : "bg-transparent py-5 text-white"
      }`}>
        
        {/* Integrated Announcement Ticker for Homepage only when not scrolled */}
        {isHomePage && (
          <div className={`transition-all duration-500 ease-in-out overflow-hidden w-full ${
            scrolled ? "max-h-0 opacity-0 -translate-y-10" : "max-h-10 opacity-100 translate-y-0"
          }`}>
            <AnnouncementTicker />
          </div>
        )}

        <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full transition-all duration-500 ${
          isHomePage && !scrolled ? "mt-4" : "mt-0"
        }`}>
          <div className="flex items-center justify-between">
            {/* Logo Section */}
            <Link href="/" className="flex items-center gap-3 group" onClick={handleLinkClick}>
              <div className="bg-primary/95 p-1.5 rounded-full border border-secondary/30 text-white group-hover:scale-105 group-hover:border-secondary transition-all duration-300 shadow-md">
                <UniversityCrest />
              </div>
              <div className="flex flex-col justify-center">
                <span className={`block font-serif font-black text-xl md:text-2xl tracking-wide leading-none transition-colors duration-300 ${
                  scrolled ? "text-primary dark:text-white" : "text-white"
                }`}>
                  BHU
                </span>
                <span className={`block text-[8px] tracking-[0.2em] uppercase font-bold mt-1.5 transition-colors duration-300 ${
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
                <button className={`relative py-1.5 flex items-center gap-1 font-semibold text-sm transition-colors group ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary" 
                    : "text-white hover:text-secondary-light"
                }`}>
                  <span>About</span>
                  <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                </button>
                
                {activeMegaMenu === "about" && (
                  <div className="absolute left-0 top-full pt-2 w-76">
                    <div className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-2xl p-2.5 flex flex-col gap-1 text-slate-800 dark:text-slate-200 animate-in fade-in slide-in-from-top-2 duration-200">
                      <Link href="/about" className="flex items-start gap-3.5 px-4 py-3 hover:bg-primary/5 dark:hover:bg-primary/10 rounded-lg transition-colors group/item" onClick={handleLinkClick}>
                        <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary dark:text-secondary group-hover/item:scale-110 transition-transform duration-300">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm group-hover/item:text-primary dark:group-hover/item:text-secondary transition-colors">About the University</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">History, vision, and legacy since 1916</div>
                        </div>
                      </Link>
                      <Link href="/about/administration" className="flex items-start gap-3.5 px-4 py-3 hover:bg-primary/5 dark:hover:bg-primary/10 rounded-lg transition-colors group/item" onClick={handleLinkClick}>
                        <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary dark:text-secondary group-hover/item:scale-110 transition-transform duration-300">
                          <User className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm group-hover/item:text-primary dark:group-hover/item:text-secondary transition-colors">Leadership & Admin</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Vice Chancellor, Deans, and Registrar</div>
                        </div>
                      </Link>
                      <Link href="/hostel" className="flex items-start gap-3.5 px-4 py-3 hover:bg-primary/5 dark:hover:bg-primary/10 rounded-lg transition-colors group/item" onClick={handleLinkClick}>
                        <div className="bg-primary/10 dark:bg-primary/20 p-2 rounded-lg text-primary dark:text-secondary group-hover/item:scale-110 transition-transform duration-300">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <div>
                          <div className="font-semibold text-sm group-hover/item:text-primary dark:group-hover/item:text-secondary transition-colors">Campus Hostels</div>
                          <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Housing information and mess facilities</div>
                        </div>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              {/* Academics Mega Menu */}
              <div 
                className="relative"
                onMouseEnter={() => setActiveMegaMenu("academics")}
                onMouseLeave={() => setActiveMegaMenu(null)}
              >
                <button className={`relative py-1.5 flex items-center gap-1 font-semibold text-sm transition-colors group ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary" 
                    : "text-white hover:text-secondary-light"
                }`}>
                  <span>Academics</span>
                  <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
                </button>

                {activeMegaMenu === "academics" && (
                  <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[720px]">
                    <div className="bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border border-slate-200/80 dark:border-slate-800/80 rounded-xl shadow-2xl p-6 grid grid-cols-3 gap-6 text-slate-800 dark:text-slate-200 animate-in fade-in slide-in-from-top-2 duration-200">
                      <div>
                        <h4 className="font-serif font-bold text-sm text-primary dark:text-secondary border-b border-slate-100 dark:border-slate-900 pb-2 mb-3 tracking-wide flex items-center gap-1.5">
                          <GraduationCap className="h-4.5 w-4.5 text-primary dark:text-secondary" /> Programs Offered
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                          <li>
                            <Link href="/academics" className="hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 inline-block duration-200" onClick={handleLinkClick}>
                              Overview of Studies
                            </Link>
                          </li>
                          <li>
                            <Link href="/academics/programs/bsc-cs" className="hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 inline-block duration-200" onClick={handleLinkClick}>
                              B.Sc. Computer Science
                            </Link>
                          </li>
                          <li>
                            <Link href="/academics/programs/btech-cse" className="hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 inline-block duration-200" onClick={handleLinkClick}>
                              B.Tech. Computer Science
                            </Link>
                          </li>
                          <li>
                            <Link href="/academics/programs/mbbs" className="hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 inline-block duration-200" onClick={handleLinkClick}>
                              MBBS Program
                            </Link>
                          </li>
                          <li>
                            <Link href="/academics/programs/ba-llb" className="hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 inline-block duration-200" onClick={handleLinkClick}>
                              B.A. LL.B. (Hons)
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-sm text-primary dark:text-secondary border-b border-slate-100 dark:border-slate-900 pb-2 mb-3 tracking-wide flex items-center gap-1.5">
                          <Building2 className="h-4.5 w-4.5 text-primary dark:text-secondary" /> Departments
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                          {departmentsData.slice(0, 5).map((dept) => (
                            <li key={dept.slug}>
                              <Link href={`/academics/departments/${dept.slug}`} className="hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 inline-block max-w-full truncate duration-200" onClick={handleLinkClick}>
                                {dept.name.replace("Department of ", "")}
                              </Link>
                            </li>
                          ))}
                          <li>
                            <Link href="/academics" className="font-semibold text-xs text-primary dark:text-secondary hover:underline flex items-center gap-1 mt-2 hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                              View All Departments <span className="text-sm">→</span>
                            </Link>
                          </li>
                        </ul>
                      </div>
                      <div>
                        <h4 className="font-serif font-bold text-sm text-primary dark:text-secondary border-b border-slate-100 dark:border-slate-900 pb-2 mb-3 tracking-wide flex items-center gap-1.5">
                          <BookOpen className="h-4.5 w-4.5 text-primary dark:text-secondary" /> Quick Resources
                        </h4>
                        <ul className="space-y-2.5 text-sm">
                          <li>
                            <Link href="/library" className="flex items-center gap-2 hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 duration-200" onClick={handleLinkClick}>
                              <BookOpen className="h-4 w-4 text-slate-400 dark:text-slate-500" /> Sayaji Rao Library
                            </Link>
                          </li>
                          <li>
                            <Link href="/examination" className="flex items-center gap-2 hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 duration-200" onClick={handleLinkClick}>
                              <Award className="h-4 w-4 text-slate-400 dark:text-slate-500" /> Exam Results
                            </Link>
                          </li>
                          <li>
                            <Link href="/placement" className="flex items-center gap-2 hover:text-primary dark:hover:text-secondary transition-colors hover:translate-x-1 duration-200" onClick={handleLinkClick}>
                              <GraduationCap className="h-4 w-4 text-slate-400 dark:text-slate-500" /> Placements Cell
                            </Link>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Admissions Menu */}
              <Link href="/admissions" className={`relative py-1.5 font-semibold text-sm transition-colors group ${
                scrolled ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary" : "text-white hover:text-secondary-light"
              }`}>
                Admissions
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </Link>

              {/* Research */}
              <Link href="/research" className={`relative py-1.5 font-semibold text-sm transition-colors group ${
                scrolled ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary" : "text-white hover:text-secondary-light"
              }`}>
                Research
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </Link>

              {/* Faculty Directory */}
              <Link href="/faculty" className={`relative py-1.5 font-semibold text-sm transition-colors group ${
                scrolled ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary" : "text-white hover:text-secondary-light"
              }`}>
                Faculty
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </Link>

              {/* Alumni */}
              <Link href="/alumni" className={`relative py-1.5 font-semibold text-sm transition-colors group ${
                scrolled ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary" : "text-white hover:text-secondary-light"
              }`}>
                Alumni
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </Link>

              {/* News & Events */}
              <Link href="/news" className={`relative py-1.5 font-semibold text-sm transition-colors group ${
                scrolled ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary" : "text-white hover:text-secondary-light"
              }`}>
                News
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-secondary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </Link>
            </nav>

            {/* Utility Icons & Auth */}
            <div className="hidden lg:flex items-center gap-4">
              {/* Search Bar Toggle */}
              <button 
                onClick={onSearchTrigger}
                className={`p-2 rounded-full border transition-all duration-300 hover:scale-105 ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary border-slate-200 dark:border-slate-800 hover:border-primary/20 dark:hover:border-secondary/20 hover:bg-slate-50 dark:hover:bg-slate-900" 
                    : "text-white hover:text-secondary border-white/20 hover:border-secondary/30 hover:bg-white/10"
                }`}
                aria-label="Search"
              >
                <Search className="h-4.5 w-4.5" />
              </button>

              {/* Dark Mode Toggle */}
              <button 
                onClick={toggleTheme}
                className={`p-2 rounded-full border transition-all duration-300 hover:scale-105 ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200 hover:text-primary dark:hover:text-secondary border-slate-200 dark:border-slate-800 hover:border-primary/20 dark:hover:border-secondary/20 hover:bg-slate-50 dark:hover:bg-slate-900" 
                    : "text-white hover:text-secondary border-white/20 hover:border-secondary/30 hover:bg-white/10"
                }`}
                aria-label="Toggle Theme"
              >
                {theme === "dark" ? <Sun className="h-4.5 w-4.5" /> : <Moon className="h-4.5 w-4.5" />}
              </button>

              {/* Auth Portal Button */}
              {isAuthenticated && user ? (
                <div className="relative group">
                  <button className={`flex items-center gap-2 px-3.5 py-2 rounded-lg border text-sm font-semibold transition-all duration-300 ${
                    scrolled 
                      ? "text-slate-800 dark:text-white border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-900" 
                      : "text-white border-white/20 hover:bg-white/10"
                  }`}>
                    <User className="h-4 w-4 text-secondary animate-pulse" />
                    <span>{user.name.split(" ")[0]}</span>
                    <ChevronDown className="h-4 w-4 transition-transform duration-300 group-hover:rotate-180" />
                  </button>
                  <div className="absolute right-0 mt-2 w-52 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl py-2 hidden group-hover:block animate-in fade-in duration-200">
                    <div className="px-4 py-2.5 border-b border-slate-100 dark:border-slate-900">
                      <p className="text-[10px] text-primary dark:text-secondary font-bold uppercase tracking-wider">{user.role} portal</p>
                      <p className="text-sm font-bold truncate text-slate-800 dark:text-white">{user.name}</p>
                    </div>
                    <Link href={`/${user.role}-portal`} className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors">
                      My Dashboard
                    </Link>
                    {user.role === "admin" && (
                      <Link href="/admin" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-primary/5 dark:hover:bg-primary/10 transition-colors">
                        Admin Console
                      </Link>
                    )}
                    <button 
                      onClick={logout}
                      className="w-full text-left flex items-center gap-2 px-4 py-2.5 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-950/10 transition-colors border-t border-slate-100 dark:border-slate-900 mt-1"
                    >
                      <LogOut className="h-4 w-4" /> Log Out
                    </button>
                  </div>
                </div>
              ) : (
                <Link href="/login">
                  <Button className="bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white text-xs border border-secondary/30 hover:border-secondary shadow-md hover:shadow-[0_0_15px_rgba(255,215,0,0.25)] flex items-center gap-1.5 px-4.5 py-2 transition-all duration-300">
                    <User className="h-4 w-4 text-secondary animate-pulse" /> Login Portal
                  </Button>
                </Link>
              )}
            </div>

            {/* Mobile Navigation Toggle */}
            <div className="flex items-center lg:hidden gap-3">
              <button 
                onClick={onSearchTrigger}
                className={`p-2 rounded-full border transition-colors ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800" 
                    : "text-white border-white/20"
                }`}
              >
                <Search className="h-5 w-5" />
              </button>
              
              <button 
                onClick={toggleTheme}
                className={`p-2 rounded-full border transition-colors ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800" 
                    : "text-white border-white/20"
                }`}
              >
                {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>

              <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`p-2 rounded-lg border transition-colors ${
                  scrolled 
                    ? "text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-800" 
                    : "text-white border-white/20"
                }`}
                aria-label="Toggle menu"
              >
                {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isOpen && (
          <div className="lg:hidden fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-[100]" onClick={() => setIsOpen(false)}>
            <div 
              className="absolute top-0 right-0 w-[300px] h-full bg-white dark:bg-slate-950 border-l border-slate-200/80 dark:border-slate-800/80 p-6 flex flex-col gap-6 text-slate-800 dark:text-slate-200 overflow-y-auto animate-in slide-in-from-right duration-300 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-900 pb-4">
                <div className="flex items-center gap-2">
                  <div className="bg-primary/95 p-1 rounded-full text-white border border-secondary/20">
                    <UniversityCrest />
                  </div>
                  <span className="font-serif font-black text-lg text-primary dark:text-white">BHU Portal</span>
                </div>
                <button 
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Drawer Links */}
              <div className="flex flex-col gap-3">
                <h3 className="font-serif font-bold text-xs text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-900 pb-1.5 mb-1.5">Navigation</h3>
                
                <Link href="/" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Home
                </Link>
                <Link href="/about" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  About BHU
                </Link>
                <Link href="/about/administration" className="font-medium text-xs text-slate-500 dark:text-slate-400 py-1 pl-4 border-l-2 border-slate-200 dark:border-slate-800 hover:text-primary dark:hover:text-secondary hover:translate-x-1 transition-all duration-200" onClick={handleLinkClick}>
                  Administration
                </Link>
                <Link href="/academics" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Academics & Study
                </Link>
                <Link href="/admissions" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Admissions
                </Link>
                <Link href="/research" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Research Overview
                </Link>
                <Link href="/faculty" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Faculty Directory
                </Link>
                <Link href="/placement" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Placement Cell
                </Link>
                <Link href="/alumni" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Alumni Network
                </Link>
                <Link href="/library" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Sayaji Rao Library
                </Link>
                <Link href="/news" className="font-semibold hover:text-primary dark:hover:text-secondary py-1 text-sm hover:translate-x-1 transition-transform duration-200" onClick={handleLinkClick}>
                  Campus News & Events
                </Link>
              </div>

              {/* Portal access */}
              <div className="flex flex-col gap-4 border-t border-slate-150 dark:border-slate-900 pt-6 mt-auto">
                {isAuthenticated && user ? (
                  <>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="bg-slate-100 dark:bg-slate-900 p-2 rounded-full border border-slate-200 dark:border-slate-800">
                        <User className="h-5 w-5 text-primary dark:text-secondary" />
                      </div>
                      <div>
                        <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{user.role} portal</div>
                        <div className="text-sm font-bold truncate max-w-[180px] text-slate-855 dark:text-white">{user.name}</div>
                      </div>
                    </div>
                    <Link href={`/${user.role}-portal`} className="block w-full text-center bg-slate-100 dark:bg-slate-900 hover:bg-primary/5 dark:hover:bg-primary/10 text-sm font-semibold py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 transition-colors" onClick={handleLinkClick}>
                      My Dashboard
                    </Link>
                    {user.role === "admin" && (
                      <Link href="/admin" className="block w-full text-center bg-slate-100 dark:bg-slate-900 hover:bg-primary/5 dark:hover:bg-primary/10 text-sm font-semibold py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 transition-colors" onClick={handleLinkClick}>
                        Admin Panel
                      </Link>
                    )}
                    <button 
                      onClick={() => { logout(); handleLinkClick(); }}
                      className="w-full text-center bg-red-50 dark:bg-red-950/20 text-red-650 dark:text-red-450 text-sm font-semibold py-2.5 rounded-lg border border-red-200 dark:border-red-900/50 flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-950/40 transition-colors"
                    >
                      <LogOut className="h-4 w-4" /> Log Out
                    </button>
                  </>
                ) : (
                  <Link href="/login" className="w-full" onClick={handleLinkClick}>
                    <button className="w-full text-center bg-gradient-to-r from-primary to-primary-dark hover:from-primary-dark hover:to-primary text-white text-sm font-semibold py-2.5 rounded-lg shadow-md border border-secondary/20 hover:border-secondary flex items-center justify-center gap-2 hover:shadow-[0_0_15px_rgba(255,215,0,0.2)] transition-all duration-300">
                      <User className="h-4 w-4 text-secondary animate-pulse" /> Login Portal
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
