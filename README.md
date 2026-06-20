# AI Career Roadmap Generator

A modern, professional, and fully responsive web application called **AI Career Roadmap Generator** (named PathCraft AI) built to help students generate structured learning roadmaps for various technology careers. 

This project is built as a trial task for **Digital Heroes**.

## Core Features

1. **Personalized Timeline Calculator**: Dynamically adjusts roadmap phases and durations based on the user's experience level (Beginner, Intermediate, Advanced) and committed study hours per week.
2. **Interactive Progress Tracker**: A checklist-based dashboard enabling students to check off skills and phases. Completion statistics are automatically calculated and visual progress bars update dynamically.
3. **Local Storage Persistence**: Checklists and theme selections (Dark/Light mode) automatically persist, so progress is never lost on refresh.
4. **Searchable Autocomplete Selector**: Users can filter through 8 technology careers dynamically:
   - GenAI Engineer
   - Java Developer
   - Full Stack Developer
   - UI/UX Designer
   - Data Scientist
   - Frontend Developer
   - Backend Developer
   - Mobile App Developer
5. **Print & PDF Export Directives**: Custom CSS print overrides (`@media print`) allow users to save or print their styled roadmaps as vector-sharp, printer-friendly PDF files.
6. **Copy to Clipboard**: One-click formatting that compiles the entire active roadmap structure into clean Markdown for sharing.
7. **Premium SaaS Aesthetics**: High-end styling featuring sleek dark modes, background linear gradients, glassmorphism cards, and fluid transitions.

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Library**: React 19 & TypeScript
- **Styling**: Tailwind CSS v4
- **Icons**: Lucide React
- **Hosting**: Vercel-compatible static deployment (100% client-side data resolution)

## Getting Started

### Prerequisites

Make sure you have Node.js (v18 or higher) and npm installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/vishnuvardhan428/ai-career-roadmap--generator.git
   cd ai-career-roadmap--generator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

### Production Build

To compile a production-ready static export:
```bash
npm run build
```

---

## Digital Heroes Submission Details

- **Built by**: Vishnu K
- **Email Contact**: [vardhanvishnu0795@gmail.com](mailto:vardhanvishnu0795@gmail.com)
- **Built for**: [Digital Heroes](https://digitalheroesco.com)
- **GitHub Repository**: [https://github.com/vishnuvardhan428/ai-career-roadmap--generator.git](https://github.com/vishnuvardhan428/ai-career-roadmap--generator.git)
