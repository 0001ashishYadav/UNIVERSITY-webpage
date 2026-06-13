"use client";

import React, { useState } from "react";
import { toast } from "react-hot-toast";
import { Button } from "@/components/ui/Button";
import { Send } from "lucide-react";

export default function RSVPButtonClient({ eventTitle }: { eventTitle: string }) {
  const [registered, setRegistered] = useState(false);

  const handleRSVP = () => {
    setRegistered(true);
    toast.success(`RSVP Confirmed! See you at: ${eventTitle}`);
  };

  return (
    <Button
      onClick={handleRSVP}
      disabled={registered}
      variant={registered ? "outline" : "primary"}
      className="w-full flex items-center justify-center gap-1.5 font-bold text-xs py-2.5 shadow"
    >
      <Send className="h-4 w-4 text-secondary" />
      <span>{registered ? "RSVP Registered" : "RSVP For This Event"}</span>
    </Button>
  );
}
