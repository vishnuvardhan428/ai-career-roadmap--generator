"use client";

import React, { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import CareerForm from "@/components/CareerForm";
import RoadmapResults from "@/components/RoadmapResults";
import Footer from "@/components/Footer";
import { getTheme, saveTheme } from "@/utils/storage";

// Static JSON imports
import genaiEngineer from "@/data/roadmaps/genai-engineer.json";
import javaDeveloper from "@/data/roadmaps/java-developer.json";
import fullStackDeveloper from "@/data/roadmaps/full-stack-developer.json";
import uiUxDesigner from "@/data/roadmaps/ui-ux-designer.json";
import dataScientist from "@/data/roadmaps/data-scientist.json";
import frontendDeveloper from "@/data/roadmaps/frontend-developer.json";
import backendDeveloper from "@/data/roadmaps/backend-developer.json";
import mobileAppDeveloper from "@/data/roadmaps/mobile-app-developer.json";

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

const ROADMAPS: Record<string, RoadmapData> = {
  "genai-engineer": genaiEngineer as RoadmapData,
  "java-developer": javaDeveloper as RoadmapData,
  "full-stack-developer": fullStackDeveloper as RoadmapData,
  "ui-ux-designer": uiUxDesigner as RoadmapData,
  "data-scientist": dataScientist as RoadmapData,
  "frontend-developer": frontendDeveloper as RoadmapData,
  "backend-developer": backendDeveloper as RoadmapData,
  "mobile-app-developer": mobileAppDeveloper as RoadmapData,
};

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("dark");
  const [isLoading, setIsLoading] = useState(false);
  const [selectedRoadmap, setSelectedRoadmap] = useState<RoadmapData | null>(null);
  
  // Custom user configuration state
  const [userConfig, setUserConfig] = useState({
    level: "Beginner",
    hours: 15,
    duration: "6 Months",
  });

  // Apply saved theme on mount
  useEffect(() => {
    const storedTheme = getTheme();
    setTimeout(() => {
      setTheme(storedTheme);
    }, 0);
    if (storedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const handleToggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    saveTheme(newTheme);
    if (newTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  };

  const handleGenerateRoadmap = (careerId: string, level: string, hours: number, duration: string) => {
    setIsLoading(true);
    
    // Simulate loading for high-quality micro-interaction
    setTimeout(() => {
      setSelectedRoadmap(ROADMAPS[careerId]);
      setUserConfig({ level, hours, duration });
      setIsLoading(false);
      
      // Smooth scroll to results
      setTimeout(() => {
        const resultsEl = document.getElementById("roadmap-results-section");
        if (resultsEl) {
          resultsEl.scrollIntoView({ behavior: "smooth" });
        }
      }, 100);
    }, 800);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
      {/* Navigation Headers */}
      <Navbar theme={theme} toggleTheme={handleToggleTheme} />

      {/* Hero Intro */}
      <HeroSection />

      {/* Inputs Form */}
      <main className="flex-grow pb-16">
        <CareerForm onGenerate={handleGenerateRoadmap} isLoading={isLoading} />

        {/* Results Timeline Display */}
        {selectedRoadmap && (
          <div id="roadmap-results-section" className="scroll-mt-20">
            <RoadmapResults
              roadmap={selectedRoadmap}
              experienceLevel={userConfig.level}
              hoursPerWeek={userConfig.hours}
              targetDuration={userConfig.duration}
            />
          </div>
        )}
      </main>

      {/* Footer Branding */}
      <Footer />
    </div>
  );
}
