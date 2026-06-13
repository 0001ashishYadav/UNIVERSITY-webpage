import React from "react";

export default function Loading() {
  return (
    <div className="min-h-[70vh] w-full flex flex-col justify-center items-center bg-slate-50/50 dark:bg-slate-950/20">
      <div className="flex flex-col items-center gap-4 text-center">
        {/* Loading Spinner */}
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-primary"></div>
        <p className="text-xs font-bold uppercase tracking-widest text-slate-400 dark:text-slate-500 animate-pulse">
          Loading Registry
        </p>
      </div>
    </div>
  );
}
