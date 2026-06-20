export interface RoadmapExportData {
  title: string;
  description: string;
  marketDemand: string;
  avgSalary: string;
  difficulty: string;
  phases: Array<{
    phaseId: number;
    title: string;
    description: string;
    estimatedWeeks: number;
    skills: string[];
    projects: Array<{ name: string; description: string }>;
    resources: Array<{ name: string; url: string; provider: string }>;
  }>;
}

export function formatRoadmapAsMarkdown(
  roadmap: RoadmapExportData,
  level: string,
  hoursPerWeek: number,
  targetDuration: string
): string {
  let md = `# AI Career Roadmap: ${roadmap.title} (${level} Level)\n\n`;
  md += `> **Customized Plan Parameters**:\n`;
  md += `> - Target Duration: ${targetDuration}\n`;
  md += `> - Study Commits: ${hoursPerWeek} hours/week\n`;
  md += `> - Estimated Market Demand: ${roadmap.marketDemand}\n`;
  md += `> - Average Salary: ${roadmap.avgSalary}\n\n`;
  md += `## Overview\n${roadmap.description}\n\n`;
  md += `---\n\n`;
  md += `## Step-by-Step Learning Timeline\n\n`;

  roadmap.phases.forEach((phase) => {
    md += `### ${phase.title}\n`;
    md += `*Timeline: ~${phase.estimatedWeeks} Weeks*\n\n`;
    md += `${phase.description}\n\n`;

    md += `#### 🛠️ Key Skills to Master\n`;
    phase.skills.forEach((skill) => {
      md += `- [ ] ${skill}\n`;
    });
    md += `\n`;

    md += `#### 💻 Recommended Projects\n`;
    phase.projects.forEach((proj) => {
      md += `- **${proj.name}**: ${proj.description}\n`;
    });
    md += `\n`;

    md += `#### 📚 Free Learning Resources\n`;
    phase.resources.forEach((res) => {
      md += `- [${res.name}](${res.url}) - Provided by ${res.provider}\n`;
    });
    md += `\n`;
    md += `---\n\n`;
  });

  md += `*Generated via AI Career Roadmap Generator | Built for Digital Heroes*\n`;
  return md;
}

export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    } else {
      // Fallback
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      const successful = document.execCommand("copy");
      document.body.removeChild(textArea);
      return successful;
    }
  } catch (err) {
    console.error("Failed to copy text: ", err);
    return false;
  }
}
