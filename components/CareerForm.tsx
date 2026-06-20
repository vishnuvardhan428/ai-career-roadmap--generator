"use client";

import React, { useState, useEffect, useRef } from "react";
import { Search, ChevronDown, Check, Compass } from "lucide-react";

interface CareerFormProps {
  onGenerate: (careerId: string, level: string, hours: number, duration: string) => void;
  isLoading: boolean;
}

const CAREERS = [
  { id: "genai-engineer", label: "GenAI Engineer", group: "Artificial Intelligence" },
  { id: "java-developer", label: "Java Developer", group: "Backend & Systems" },
  { id: "full-stack-developer", label: "Full Stack Developer", group: "Web Development" },
  { id: "ui-ux-designer", label: "UI/UX Designer", group: "Design & Product" },
  { id: "data-scientist", label: "Data Scientist", group: "Data & Analytics" },
  { id: "frontend-developer", label: "Frontend Developer", group: "Web Development" },
  { id: "backend-developer", label: "Backend Developer", group: "Backend & Systems" },
  { id: "mobile-app-developer", label: "Mobile App Developer", group: "Mobile Platforms" },
];

const EXPERIENCE_LEVELS = ["Beginner", "Intermediate", "Advanced"];
const TARGET_DURATIONS = ["3 Months", "6 Months", "12 Months"];

export default function CareerForm({ onGenerate, isLoading }: CareerFormProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCareer, setSelectedCareer] = useState(CAREERS[0]);
  const [experienceLevel, setExperienceLevel] = useState("Beginner");
  const [hoursPerWeek, setHoursPerWeek] = useState(15);
  const [targetDuration, setTargetDuration] = useState("6 Months");

  // Dropdown open states
  const [isCareerOpen, setIsCareerOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsCareerOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredCareers = searchQuery
    ? CAREERS.filter((c) =>
        c.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.group.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : CAREERS;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCareer) return;
    onGenerate(selectedCareer.id, experienceLevel, hoursPerWeek, targetDuration);
  };

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 print:hidden">
      <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/60 dark:bg-zinc-900/60 p-6 sm:p-8 shadow-xl backdrop-blur-md">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            
            {/* Career Goal Searchable Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-300 mb-2">
                Career Goal
              </label>
              <button
                type="button"
                onClick={() => setIsCareerOpen(!isCareerOpen)}
                className="flex w-full items-center justify-between rounded-xl border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 text-left text-sm text-zinc-900 dark:text-white shadow-sm hover:bg-gray-50 dark:hover:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
              >
                <span>{selectedCareer ? selectedCareer.label : "Select Career"}</span>
                <ChevronDown className={`h-4 w-4 text-zinc-400 transition-transform ${isCareerOpen ? 'rotate-180' : ''}`} />
              </button>

              {isCareerOpen && (
                <div className="absolute left-0 right-0 z-50 mt-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 p-2 shadow-lg max-h-72 overflow-y-auto">
                  {/* Search inside Dropdown */}
                  <div className="relative mb-2 flex items-center">
                    <Search className="absolute left-3 h-4 w-4 text-zinc-400" />
                    <input
                      type="text"
                      placeholder="Search career fields..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full rounded-lg border border-gray-200 dark:border-zinc-800 bg-gray-50 dark:bg-zinc-900 py-2 pl-9 pr-4 text-xs sm:text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>

                  {/* Career Options */}
                  <div className="space-y-1">
                    {filteredCareers.length === 0 ? (
                      <p className="p-2 text-xs text-zinc-500 text-center">No careers found</p>
                    ) : (
                      filteredCareers.map((career) => (
                        <button
                          key={career.id}
                          type="button"
                          onClick={() => {
                            setSelectedCareer(career);
                            setIsCareerOpen(false);
                            setSearchQuery("");
                          }}
                          className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs sm:text-sm transition-colors ${
                            selectedCareer?.id === career.id
                              ? "bg-indigo-500 text-white"
                              : "text-zinc-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-900"
                          }`}
                        >
                          <div>
                            <span className="font-medium">{career.label}</span>
                            <span
                              className={`block text-[10px] ${
                                selectedCareer?.id === career.id ? "text-indigo-200" : "text-zinc-400"
                              }`}
                            >
                              {career.group}
                            </span>
                          </div>
                          {selectedCareer?.id === career.id && <Check className="h-4 w-4 text-white" />}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Experience Level */}
            <div>
              <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-300 mb-2">
                Experience Level
              </label>
              <div className="grid grid-cols-3 gap-2">
                {EXPERIENCE_LEVELS.map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => setExperienceLevel(level)}
                    className={`rounded-xl border py-3 text-center text-xs font-semibold shadow-sm transition-all focus:outline-none ${
                      experienceLevel === level
                        ? "border-indigo-500 bg-indigo-500 text-white ring-2 ring-indigo-500/20"
                        : "border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900"
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            {/* Hours Available Per Week */}
            <div>
              <label htmlFor="hours-per-week" className="block text-sm font-semibold text-zinc-900 dark:text-zinc-300 mb-2">
                Hours Available Per Week
              </label>
              <div className="relative">
                <input
                  id="hours-per-week"
                  type="number"
                  min="1"
                  max="168"
                  value={hoursPerWeek}
                  onChange={(e) => setHoursPerWeek(Math.max(1, parseInt(e.target.value) || 0))}
                  className="w-full rounded-xl border border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 px-4 py-3 text-sm text-zinc-900 dark:text-white shadow-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-colors"
                />
                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-zinc-400">
                  hrs/week
                </span>
              </div>
            </div>

            {/* Target Duration */}
            <div>
              <label className="block text-sm font-semibold text-zinc-900 dark:text-zinc-300 mb-2">
                Target Duration
              </label>
              <div className="grid grid-cols-3 gap-2">
                {TARGET_DURATIONS.map((dur) => (
                  <button
                    key={dur}
                    type="button"
                    onClick={() => setTargetDuration(dur)}
                    className={`rounded-xl border py-3 text-center text-xs font-semibold shadow-sm transition-all focus:outline-none ${
                      targetDuration === dur
                        ? "border-indigo-500 bg-indigo-500 text-white ring-2 ring-indigo-500/20"
                        : "border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-700 dark:text-zinc-300 hover:bg-gray-50 dark:hover:bg-zinc-900"
                    }`}
                  >
                    {dur}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Submit button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-6 py-4 text-sm sm:text-base font-bold text-white shadow-lg shadow-purple-500/20 hover:opacity-90 active:scale-[0.98] disabled:opacity-50 transition-all cursor-pointer"
            >
              <Compass className="h-5 w-5 animate-spin-slow" />
              {isLoading ? "Analyzing Requirements..." : "Generate Roadmap"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
