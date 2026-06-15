"use client";

import { Button } from "@/components/ui/button";
import { Printer } from "lucide-react";

export function PrintButton() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <Button onClick={handlePrint} className="bg-primary hover:bg-primary/90">
      <Printer className="mr-2 h-4 w-4" />
      Print / Save PDF
    </Button>
  );
}
