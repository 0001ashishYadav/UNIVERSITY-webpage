"use client";

import React, { useState, useEffect } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import MobileBottomNav from "./MobileBottomNav";
import SearchBar from "@/components/modules/SearchBar";

export default function PublicLayout({ children }: { children: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false);

  // Keyboard shortcut listener (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openSearch = () => setSearchOpen(true);
  const closeSearch = () => setSearchOpen(false);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Search overlay modal */}
      <SearchBar isOpen={searchOpen} onClose={closeSearch} />

      {/* Sticky Header */}
      <Navbar onSearchTrigger={openSearch} />

      {/* Main Content Area */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <Footer />

      {/* Mobile Bottom Utility Bar */}
      <MobileBottomNav onSearchTrigger={openSearch} />
      
      {/* Spacer to prevent mobile bottom nav overlap */}
      <div className="h-14 lg:hidden" />
    </div>
  );
}
