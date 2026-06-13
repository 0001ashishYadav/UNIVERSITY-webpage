"use client";

import React from "react";
import Link from "next/link";
import { Landmark, ArrowLeft, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center items-center p-4">
      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-primary/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-md w-full text-center space-y-6 relative z-10">
        <div className="inline-flex bg-primary/10 text-primary dark:text-secondary p-4 rounded-full">
          <AlertCircle className="h-10 w-10 animate-bounce" />
        </div>

        <h1 className="font-serif font-black text-6xl text-slate-800 dark:text-white">404</h1>
        
        <h2 className="font-serif font-bold text-xl text-slate-700 dark:text-slate-200">
          Page Not Found
        </h2>
        
        <p className="text-xs md:text-sm text-slate-500 leading-relaxed max-w-sm mx-auto">
          The academic page or administrative registry you are querying does not exist or has been shifted.
        </p>

        <div className="pt-4">
          <Link href="/" className="inline-flex">
            <Button variant="primary" className="flex items-center gap-2 font-bold text-xs shadow-md">
              <ArrowLeft className="h-4 w-4" /> Back to Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
