export interface RoadmapProgress {
  completedSkills: string[]; // List of skill names completed
  completedPhases: number[]; // List of phase IDs completed
}

export interface ProgressState {
  [roadmapId: string]: RoadmapProgress;
}

const PROGRESS_KEY = "ai_roadmap_generator_progress";
const THEME_KEY = "ai_roadmap_generator_theme";

export function getProgress(): ProgressState {
  if (typeof window === "undefined") return {};
  try {
    const data = localStorage.getItem(PROGRESS_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error("Error reading progress from localStorage", error);
    return {};
  }
}

export function saveProgress(state: ProgressState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Error saving progress to localStorage", error);
  }
}

export function getRoadmapProgress(roadmapId: string): RoadmapProgress {
  const progress = getProgress();
  return progress[roadmapId] || { completedSkills: [], completedPhases: [] };
}

export function saveRoadmapProgress(roadmapId: string, roadmapProgress: RoadmapProgress) {
  const progress = getProgress();
  progress[roadmapId] = roadmapProgress;
  saveProgress(progress);
}

export function getTheme(): "light" | "dark" {
  if (typeof window === "undefined") return "dark"; // Default to dark mode for modern SaaS feel
  try {
    const theme = localStorage.getItem(THEME_KEY);
    if (theme === "light" || theme === "dark") {
      return theme;
    }
    // Fallback to media query preference
    if (window.matchMedia("(prefers-color-scheme: light)").matches) {
      return "light";
    }
    return "dark";
  } catch {
    return "dark";
  }
}

export function saveTheme(theme: "light" | "dark") {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch (error) {
    console.error("Error saving theme to localStorage", error);
  }
}
