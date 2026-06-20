"use client";

import React from "react";
import { Sparkles, Route, GraduationCap } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="relative overflow-hidden py-16 sm:py-24 print:hidden">
      {/* Background ambient light gradients */}
      <div className="absolute top-0 left-1/2 -z-10 h-[600px] w-[1000px] -translate-x-1/2 [mask-image:radial-gradient(100%_100%_at_top,white,transparent)]">
        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-300/30 to-purple-400/30 dark:from-indigo-950/20 dark:to-purple-900/30 opacity-70 blur-3xl"></div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
        {/* Sparkle badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 dark:border-indigo-900 bg-indigo-50/50 dark:bg-indigo-950/20 px-3 py-1 text-xs sm:text-sm text-indigo-600 dark:text-indigo-400 mb-6 backdrop-blur-sm animate-fade-in">
          <Sparkles className="h-4 w-4 text-indigo-500 animate-spin-slow" />
          <span>Interactive Career Architect powered by Local Data</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-extrabold tracking-tight text-zinc-900 dark:text-white sm:text-6xl max-w-4xl mx-auto leading-none">
          AI Career <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Roadmap Generator</span>
        </h1>

        {/* Tagline */}
        <p className="mt-6 text-base sm:text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
          Generate personalized learning paths for your dream technology career. Input your experience, study dedication, and goals to build your route to success.
        </p>

        {/* Visual quick features */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 max-w-3xl mx-auto text-left">
          <div className="flex items-start gap-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 p-4 backdrop-blur-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
              <Route className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-950 dark:text-white text-sm sm:text-base">Structured Phases</h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">Step-by-step modular guide designed for step-by-step progress.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 p-4 backdrop-blur-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-950 dark:text-white text-sm sm:text-base">Free Web Resources</h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">Linked standard web courses, guides, and documentations.</p>
            </div>
          </div>

          <div className="flex items-start gap-3 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white/50 dark:bg-zinc-900/50 p-4 backdrop-blur-sm">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-pink-500/10 text-pink-500">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-semibold text-zinc-950 dark:text-white text-sm sm:text-base">Target Timeline</h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">Calculates weeks dynamically based on your available hours.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
