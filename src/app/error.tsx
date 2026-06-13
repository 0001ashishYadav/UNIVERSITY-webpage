"use client";

import React, { useEffect } from "react";
import { AlertCircle, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log the error to diagnostics
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-[70vh] flex flex-col justify-center items-center p-4 text-center space-y-6">
      <div className="inline-flex bg-red-100 dark:bg-red-950/20 text-red-655 p-3 rounded-full">
        <AlertCircle className="h-10 w-10 text-red-600" />
      </div>

      <h2 className="font-serif font-bold text-xl text-slate-800 dark:text-white">
        Academic System Error
      </h2>
      
      <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
        An unexpected error occurred while processing this registry view. You can attempt to reload the segment.
      </p>

      <Button
        onClick={() => reset()}
        variant="primary"
        className="flex items-center gap-1.5 font-bold text-xs py-2 shadow"
      >
        <RotateCcw className="h-4 w-4 text-secondary" />
        <span>Reload View</span>
      </Button>
    </div>
  );
}
