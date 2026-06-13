"use client";

import React from "react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

export default function ProgramApplyBtn({ programName }: { programName: string }) {
  const handleApply = () => {
    toast.success(`Application portal opened for ${programName}. Redirecting to CUET forms registration...`);
  };

  return (
    <Button
      onClick={handleApply}
      variant="primary"
      className="w-full flex items-center justify-center gap-1.5 font-bold text-xs py-2.5 shadow"
    >
      <Send className="h-4 w-4 text-secondary" />
      <span>Apply Online for Admission</span>
    </Button>
  );
}
