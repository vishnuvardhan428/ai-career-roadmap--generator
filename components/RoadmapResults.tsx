"use client";

import React, { useState, useEffect } from "react";
import {
  Calendar,
  Clock,
  Briefcase,
  TrendingUp,
  DollarSign,
  Award,
  CheckCircle,
  Copy,
  Sparkles,
  BookOpen,
  Code,
  CheckSquare,
  Square,
  RefreshCw,
} from "lucide-react";
import ResourceCard from "./ResourceCard";
import PDFDownloadButton from "./PDFDownloadButton";
import { getRoadmapProgress, saveRoadmapProgress } from "../utils/storage";
import { formatRoadmapAsMarkdown, copyToClipboard } from "../utils/exporter";

interface Project {
  name: string;
  description: string;
}

interface Resource {
  name: string;
  url: string;
  provider: string;
}

interface Phase {
  phaseId: number;
  title: string;
  description: string;
  estimatedWeeks: number;
  skills: string[];
  projects: Project[];
  resources: Resource[];
}

interface RoadmapData {
  id: string;
  title: string;
  description: string;
  marketDemand: string;
  avgSalary: string;
  difficulty: string;
  phases: Phase[];
}

interface RoadmapResultsProps {
  roadmap: RoadmapData;
  experienceLevel: string;
  hoursPerWeek: number;
  targetDuration: string;
}

export default function RoadmapResults({
  roadmap,
  experienceLevel,
  hoursPerWeek,
  targetDuration,
}: RoadmapResultsProps) {
  // Load local storage progress
  const [completedSkills, setCompletedSkills] = useState<string[]>([]);
  const [completedPhases, setCompletedPhases] = useState<number[]>([]);
  const [copied, setCopied] = useState(false);

  // Initialize progress from localStorage
  useEffect(() => {
    const progress = getRoadmapProgress(roadmap.id);
    setTimeout(() => {
      setCompletedSkills(progress.completedSkills);
      setCompletedPhases(progress.completedPhases);
    }, 0);
  }, [roadmap.id]);

  // Save progress changes
  const updateProgress = (newSkills: string[], newPhases: number[]) => {
    setCompletedSkills(newSkills);
    setCompletedPhases(newPhases);
    saveRoadmapProgress(roadmap.id, {
      completedSkills: newSkills,
      completedPhases: newPhases,
    });
  };

  // Toggle skills checkbox
  const handleToggleSkill = (skill: string) => {
    const newSkills = completedSkills.includes(skill)
      ? completedSkills.filter((s) => s !== skill)
      : [...completedSkills, skill];
    
    // Check if all skills in a phase are complete to auto-complete the phase
    const updatedPhases = [...completedPhases];
    roadmap.phases.forEach((phase) => {
      const allPhaseSkillsCompleted = phase.skills.every((s) => newSkills.includes(s));
      if (allPhaseSkillsCompleted && !updatedPhases.includes(phase.phaseId)) {
        updatedPhases.push(phase.phaseId);
      } else if (!allPhaseSkillsCompleted && updatedPhases.includes(phase.phaseId)) {
        const idx = updatedPhases.indexOf(phase.phaseId);
        updatedPhases.splice(idx, 1);
      }
    });

    updateProgress(newSkills, updatedPhases);
  };

  // Toggle phase checkbox
  const handleTogglePhase = (phaseId: number, phaseSkills: string[]) => {
    const isCompleted = completedPhases.includes(phaseId);
    let newPhases: number[];
    let newSkills = [...completedSkills];

    if (isCompleted) {
      newPhases = completedPhases.filter((id) => id !== phaseId);
      // Remove all skills of this phase
      newSkills = newSkills.filter((s) => !phaseSkills.includes(s));
    } else {
      newPhases = [...completedPhases, phaseId];
      // Add all skills of this phase
      phaseSkills.forEach((s) => {
        if (!newSkills.includes(s)) newSkills.push(s);
      });
    }

    updateProgress(newSkills, newPhases);
  };

  // Reset progress
  const handleResetProgress = () => {
    if (window.confirm("Are you sure you want to reset all checked progress for this career?")) {
      updateProgress([], []);
    }
  };

  // Math engines to estimate dynamic duration
  const totalBaseWeeks = roadmap.phases.reduce((sum, p) => sum + p.estimatedWeeks, 0);
  
  // Experience level modifiers
  let levelScale = 1.0;
  if (experienceLevel === "Intermediate") levelScale = 0.8;
  if (experienceLevel === "Advanced") levelScale = 0.55;

  // Study hours modifiers (assumes standard baseline is 15 hours/week)
  const hoursScale = 15 / hoursPerWeek;

  // Final adjusted weeks
  const adjustedWeeks = Math.max(1, Math.round(totalBaseWeeks * levelScale * hoursScale));
  const estimatedMonths = (adjustedWeeks / 4.3).toFixed(1);

  // Compare with target duration (e.g. "3 Months" -> 13 weeks, "6 Months" -> 26 weeks, etc.)
  let targetWeeks = 26;
  if (targetDuration === "3 Months") targetWeeks = 13;
  if (targetDuration === "12 Months") targetWeeks = 52;

  const isAheadOfTarget = adjustedWeeks <= targetWeeks;

  // Total skills list
  const allSkills = roadmap.phases.flatMap((p) => p.skills);
  const totalSkillsCount = allSkills.length;
  const completedSkillsCount = completedSkills.filter((s) => allSkills.includes(s)).length;
  const progressPercent = totalSkillsCount > 0 ? Math.round((completedSkillsCount / totalSkillsCount) * 100) : 0;

  // Copy markdown to clipboard
  const handleCopyMarkdown = async () => {
    const md = formatRoadmapAsMarkdown(roadmap, experienceLevel, hoursPerWeek, targetDuration);
    const success = await copyToClipboard(md);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mt-12 mb-24">
      
      {/* Printable Report Header */}
      <div className="hidden print:block text-black mb-8 border-b-2 border-zinc-300 pb-4">
        <h1 className="text-3xl font-extrabold">{roadmap.title} Career Roadmap</h1>
        <p className="text-sm text-zinc-600 mt-2">
          Tailored Path for: {experienceLevel} Level | study load: {hoursPerWeek} hrs/week | Target: {targetDuration}
        </p>
        <p className="text-xs text-zinc-500 mt-1">Generated by PathCraft AI Career Roadmap Generator</p>
      </div>

      {/* Control bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b border-gray-200 dark:border-zinc-800 pb-6 print:hidden">
        <div>
          <h2 className="text-2xl font-bold text-zinc-900 dark:text-white flex items-center gap-2">
            <Award className="h-6 w-6 text-indigo-500" />
            Your Custom Roadmap
          </h2>
          <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
            Customize, track, print, or copy this study outline.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Copy button */}
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-2 rounded-xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 px-4 py-2.5 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-300 hover:bg-gray-100 dark:hover:bg-zinc-800 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500 cursor-pointer"
          >
            <Copy className={`h-4 w-4 ${copied ? "text-green-500 animate-bounce" : "text-indigo-500"}`} />
            <span>{copied ? "Copied!" : "Copy Markdown"}</span>
          </button>

          {/* PDF Download Button */}
          <PDFDownloadButton />

          {/* Reset progress */}
          {(completedSkills.length > 0 || completedPhases.length > 0) && (
            <button
              onClick={handleResetProgress}
              title="Reset Progress"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 dark:border-red-950/30 bg-red-50/50 dark:bg-red-950/15 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-950/30 transition-colors focus:outline-none"
            >
              <RefreshCw className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Progress tracker banner */}
      <div className="rounded-2xl border border-indigo-100 dark:border-indigo-950/40 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-950/20 dark:to-purple-950/20 p-6 mb-8 shadow-sm print:hidden">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-md shadow-indigo-500/20">
              <CheckCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="font-bold text-zinc-900 dark:text-white">
                Roadmap Progress Tracker
              </h3>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {completedSkillsCount} of {totalSkillsCount} skills mastered ({progressPercent}%)
              </p>
            </div>
          </div>
          
          <div className="w-full sm:w-64">
            <div className="flex items-center justify-between text-xs font-semibold text-zinc-600 dark:text-zinc-400 mb-1">
              <span>Progress</span>
              <span>{progressPercent}%</span>
            </div>
            <div className="h-3 w-full bg-gray-200 dark:bg-zinc-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500 ease-out"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Overview Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        
        {/* Career Goal details */}
        <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-500">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">Role</span>
              <h3 className="text-md font-bold text-zinc-900 dark:text-white">{roadmap.title}</h3>
            </div>
          </div>
        </div>

        {/* Market Demand details */}
        <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-500/10 text-purple-500">
              <TrendingUp className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">Market Demand</span>
              <h3 className="text-md font-bold text-zinc-900 dark:text-white">{roadmap.marketDemand}</h3>
            </div>
          </div>
        </div>

        {/* Avg Salary details */}
        <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-pink-500/10 text-pink-500">
              <DollarSign className="h-5 w-5" />
            </div>
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-zinc-400">Average Salary</span>
              <h3 className="text-md font-bold text-zinc-900 dark:text-white">{roadmap.avgSalary}</h3>
            </div>
          </div>
        </div>

        {/* Dynamic Timeline details */}
        <div className="rounded-2xl border border-indigo-200 dark:border-indigo-900 bg-indigo-50/20 dark:bg-indigo-950/10 p-6 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-500 text-white shadow-sm shadow-indigo-500/10">
              <Clock className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-indigo-500 dark:text-indigo-400">Personalized Pace</span>
              <h3 className="text-md font-bold text-zinc-900 dark:text-white">
                ~{adjustedWeeks} Weeks <span className="text-xs font-normal text-zinc-400">({estimatedMonths} months)</span>
              </h3>
              
              <span className={`inline-flex items-center gap-1 mt-1 text-[10px] font-bold uppercase ${isAheadOfTarget ? "text-green-600 dark:text-green-400" : "text-amber-600 dark:text-amber-400"}`}>
                <Calendar className="h-3 w-3" />
                {isAheadOfTarget ? "Fits target duration" : "Intense pace: Add weekly hours"}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Main Roadmap & Side bar */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Step-by-Step Learning Timeline (2 cols) */}
        <div className="lg:col-span-2 space-y-8">
          
          <div className="border-b border-gray-200 dark:border-zinc-800 pb-4">
            <h3 className="text-xl font-bold text-zinc-900 dark:text-white">
              Step-by-Step Learning Roadmap
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
              Phases ordered chronologically. Check off phases once skills are complete.
            </p>
          </div>

          <div className="relative border-l-2 border-indigo-200 dark:border-zinc-800 ml-4 pl-6 sm:pl-8 space-y-12">
            {roadmap.phases.map((phase, idx) => {
              const isPhaseCompleted = completedPhases.includes(phase.phaseId);
              
              // Count phase skills progress
              const phaseCompletedSkills = phase.skills.filter((s) => completedSkills.includes(s)).length;
              const phaseProgressPercent = Math.round((phaseCompletedSkills / phase.skills.length) * 100);

              return (
                <div key={phase.phaseId} className="relative group page-break-inside-avoid">
                  
                  {/* Timeline dot */}
                  <div
                    onClick={() => handleTogglePhase(phase.phaseId, phase.skills)}
                    className={`absolute -left-[35px] sm:-left-[43px] top-1.5 flex h-6 w-6 sm:h-8 sm:w-8 cursor-pointer items-center justify-center rounded-full border-2 transition-all ${
                      isPhaseCompleted
                        ? "border-indigo-500 bg-indigo-500 text-white shadow-sm shadow-indigo-500/20"
                        : "border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-zinc-400 hover:border-indigo-500"
                    }`}
                  >
                    {isPhaseCompleted ? (
                      <CheckCircle className="h-3 w-3 sm:h-4.5 sm:w-4.5" />
                    ) : (
                      <span className="text-[10px] sm:text-xs font-bold">{idx + 1}</span>
                    )}
                  </div>

                  {/* Card Container */}
                  <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/30 p-6 shadow-sm group-hover:border-indigo-500/30 transition-all duration-200">
                    
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <h4 className="text-md sm:text-lg font-bold text-zinc-900 dark:text-white flex items-center gap-2">
                        {phase.title}
                        {isPhaseCompleted && (
                          <span className="inline-flex items-center gap-0.5 rounded-full bg-green-50 dark:bg-green-950/20 px-2 py-0.5 text-[10px] font-medium text-green-700 dark:text-green-400 ring-1 ring-inset ring-green-600/15">
                            Completed
                          </span>
                        )}
                      </h4>
                      
                      <span className="inline-flex shrink-0 items-center gap-1 text-xs text-zinc-400 bg-gray-50 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded-lg px-2.5 py-1">
                        <Clock className="h-3 w-3 text-indigo-500" />
                        ~{phase.estimatedWeeks} Weeks
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                      {phase.description}
                    </p>

                    {/* Progress slider for phase */}
                    <div className="mb-6 print:hidden">
                      <div className="flex justify-between text-[11px] font-semibold text-zinc-400 mb-1">
                        <span>Phase progress</span>
                        <span>{phaseCompletedSkills}/{phase.skills.length} skills</span>
                      </div>
                      <div className="h-1.5 w-full bg-gray-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-indigo-500 transition-all duration-300"
                          style={{ width: `${phaseProgressPercent}%` }}
                        ></div>
                      </div>
                    </div>

                    {/* Phase Skills checklist */}
                    <div className="mb-6">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
                        <CheckSquare className="h-4 w-4 text-indigo-500 shrink-0" />
                        Skills to Learn ({phase.skills.length})
                      </h5>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {phase.skills.map((skill) => {
                          const isSkillChecked = completedSkills.includes(skill);
                          return (
                            <button
                              key={skill}
                              type="button"
                              onClick={() => handleToggleSkill(skill)}
                              className={`flex items-center gap-2.5 text-left text-xs p-2 rounded-lg border transition-all ${
                                isSkillChecked
                                  ? "border-indigo-500/20 bg-indigo-50/20 dark:bg-indigo-950/10 text-indigo-600 dark:text-indigo-400 font-semibold"
                                  : "border-gray-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-850"
                              }`}
                            >
                              <span className="shrink-0">
                                {isSkillChecked ? (
                                  <CheckCircle className="h-4.5 w-4.5 text-indigo-500" />
                                ) : (
                                  <Square className="h-4.5 w-4.5 text-zinc-300 dark:text-zinc-700" />
                                )}
                              </span>
                              <span className="line-clamp-1">{skill}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Phase Projects */}
                    <div className="mb-6 border-t border-gray-100 dark:border-zinc-800/50 pt-4">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
                        <Code className="h-4 w-4 text-purple-500 shrink-0" />
                        Recommended Projects
                      </h5>
                      <div className="space-y-3">
                        {phase.projects.map((proj) => (
                          <div
                            key={proj.name}
                            className="bg-gray-50 dark:bg-zinc-950/40 border border-gray-100 dark:border-zinc-850 p-3.5 rounded-xl"
                          >
                            <h6 className="text-xs sm:text-sm font-bold text-zinc-900 dark:text-white">
                              {proj.name}
                            </h6>
                            <p className="text-[11px] sm:text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                              {proj.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Phase Resources */}
                    <div className="border-t border-gray-100 dark:border-zinc-800/50 pt-4">
                      <h5 className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500 mb-3 flex items-center gap-1.5">
                        <BookOpen className="h-4 w-4 text-pink-500 shrink-0" />
                        Free Resources ({phase.resources.length})
                      </h5>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {phase.resources.map((res) => (
                          <ResourceCard
                            key={res.name}
                            name={res.name}
                            url={res.url}
                            provider={res.provider}
                          />
                        ))}
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* Global Summary Sidebar (1 col) */}
        <div className="space-y-6">
          
          {/* Career Overview Card */}
          <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 p-6 backdrop-blur-sm">
            <h4 className="text-md font-bold text-zinc-900 dark:text-white mb-3">
              Career Overview
            </h4>
            <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {roadmap.description}
            </p>
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-zinc-800 space-y-3 text-xs sm:text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Demand Level</span>
                <span className="font-semibold text-indigo-500">{roadmap.marketDemand}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Avg Salary Range</span>
                <span className="font-semibold text-zinc-900 dark:text-white">{roadmap.avgSalary}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Base Difficulty</span>
                <span className="font-semibold text-zinc-900 dark:text-white">{roadmap.difficulty}</span>
              </div>
            </div>
          </div>

          {/* Global Checklist Sidebar */}
          <div className="rounded-2xl border border-gray-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 p-6 backdrop-blur-sm">
            <h4 className="text-md font-bold text-zinc-900 dark:text-white mb-3">
              Skills Checklist Overview
            </h4>
            
            <div className="max-h-72 overflow-y-auto pr-1 space-y-2">
              {allSkills.map((skill) => {
                const isChecked = completedSkills.includes(skill);
                return (
                  <div
                    key={skill}
                    onClick={() => handleToggleSkill(skill)}
                    className="flex items-center gap-2 cursor-pointer p-1 hover:bg-gray-50 dark:hover:bg-zinc-900 rounded-md transition-colors"
                  >
                    {isChecked ? (
                      <CheckCircle className="h-4 w-4 text-indigo-500 shrink-0" />
                    ) : (
                      <div className="h-4 w-4 rounded border border-gray-300 dark:border-zinc-700 bg-transparent shrink-0"></div>
                    )}
                    <span className={`text-xs ${isChecked ? "text-indigo-500 line-through" : "text-zinc-600 dark:text-zinc-300"} truncate`}>
                      {skill}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tips card */}
          <div className="rounded-2xl border border-indigo-100 dark:border-indigo-950/40 bg-indigo-50/20 dark:bg-indigo-950/5 p-6">
            <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400 mb-2 flex items-center gap-1">
              <Sparkles className="h-4.5 w-4.5" />
              SaaS Study Recommendation
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Allocate at least 2 hours of hands-on project building for every 1 hour of reading. Completing the projects detailed inside the learning phases will build a portfolio suitable for Digital Heroes recruitment cycles.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
