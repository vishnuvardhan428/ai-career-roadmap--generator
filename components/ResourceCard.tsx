"use client";

import React from "react";
import { ExternalLink, BookOpen } from "lucide-react";

interface ResourceCardProps {
  name: string;
  url: string;
  provider: string;
}

export default function ResourceCard({ name, url, provider }: ResourceCardProps) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col justify-between p-4 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 hover:bg-white/80 dark:hover:bg-zinc-900/80 hover:border-indigo-500/50 hover:shadow-md transition-all duration-200"
    >
      <div>
        <div className="flex items-start justify-between gap-2">
          {/* Resource icon/title */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
              <BookOpen className="h-4 w-4" />
            </div>
            <h4 className="font-semibold text-zinc-900 dark:text-white text-sm sm:text-base group-hover:text-indigo-500 transition-colors line-clamp-1">
              {name}
            </h4>
          </div>
          <ExternalLink className="h-4 w-4 text-zinc-400 group-hover:text-indigo-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
        </div>
      </div>

      {/* Provider tag */}
      <div className="mt-4 flex items-center justify-between">
        <span className="text-xs text-zinc-400 dark:text-zinc-500">Free material</span>
        <span className="inline-flex items-center rounded-md bg-indigo-50 dark:bg-indigo-950/30 px-2 py-1 text-[10px] font-medium text-indigo-700 dark:text-indigo-400 ring-1 ring-inset ring-indigo-700/10 dark:ring-indigo-400/20">
          {provider}
        </span>
      </div>
    </a>
  );
}
