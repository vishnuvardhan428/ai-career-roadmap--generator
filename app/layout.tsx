import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Career Roadmap Generator",
  description: "Generate personalized learning paths for your dream technology career.",
  openGraph: {
    title: "AI Career Roadmap Generator",
    description: "Generate personalized learning paths for your dream technology career.",
    type: "website",
    url: "https://digitalheroesco.com",
    siteName: "PathCraft AI",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Career Roadmap Generator",
    description: "Generate personalized learning paths for your dream technology career.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-50 transition-colors duration-300">
        {children}
      </body>
    </html>
  );
}
