"use client";

import React from "react";
import { Github, Mail, Shield } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 py-12 px-4 sm:px-6 lg:px-8 mt-auto transition-colors duration-300 print:hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          
          {/* Brand/Credits */}
          <div>
            <span className="text-md font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
              PathCraft AI
            </span>
            <p className="mt-2 text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
              Personalized technology career roadmap generator.
            </p>
          </div>

          {/* Mandatory Digital Heroes Creator Info */}
          <div className="flex flex-col items-center md:items-center justify-center border-y md:border-y-0 border-gray-100 dark:border-zinc-900 py-6 md:py-0">
            <div className="rounded-2xl bg-indigo-50/50 dark:bg-indigo-950/20 border border-indigo-100/50 dark:border-indigo-900/30 px-6 py-4 shadow-sm text-center">
              <span className="block text-xs font-semibold uppercase tracking-wider text-indigo-500 mb-2">
                Developer Profile
              </span>
              <h4 className="text-md font-bold text-zinc-900 dark:text-white">
                Built by: Vishnu K
              </h4>
              <a
                href="mailto:vardhanvishnu0795@gmail.com"
                className="mt-1 inline-flex items-center gap-1.5 text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 hover:underline hover:opacity-90 font-medium"
              >
                <Mail className="h-3.5 w-3.5" />
                vardhanvishnu0795@gmail.com
              </a>
            </div>
          </div>

          {/* GitHub Repository & Copyrights */}
          <div className="flex flex-col items-center md:items-end justify-center gap-4">
            {/* GitHub Repository link */}
            <a
              href="https://github.com/vishnuvardhan428/ai-career-roadmap--generator.git"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-850 shadow-sm transition-all"
            >
              <Github className="h-4 w-4" />
              <span>GitHub Repository</span>
            </a>

            <div className="flex items-center gap-1 text-[11px] text-zinc-400 dark:text-zinc-500">
              <Shield className="h-3 w-3" />
              <span>© {currentYear} AI Career Roadmap Generator. All Rights Reserved.</span>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
