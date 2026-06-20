"use client";

import React from "react";
import { Printer } from "lucide-react";

export default function PDFDownloadButton() {
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  return (
    <button
      onClick={handlePrint}
      className="flex items-center gap-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 print:hidden cursor-pointer"
    >
      <Printer className="h-4 w-4 text-indigo-500" />
      <span>Print / Save as PDF</span>
    </button>
  );
}
