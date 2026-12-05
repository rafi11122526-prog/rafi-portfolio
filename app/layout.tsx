import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import "./globals.css";
import { profileConfig } from "@/data/profile";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteTitle =
  "Rafi Ullah — Full-Stack Web & AI Application Developer";
const siteDescription =
  "Portfolio of Rafi Ullah: Full-Stack Web Applications (React, TypeScript, Next.js, Node.js, Express, SQLite), AI & RAG Systems, Kotlin Android Apps, E-Commerce Storefronts, and Business Automation.";

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
  keywords: [
    "Rafi Ullah",
    "Full-Stack Web Developer",
    "AI Application Developer",
    "React",
    "TypeScript",
    "Next.js",
    "Node.js",
    "Express.js",
    "RAG Systems",
    "DocuCleanse",
    "Offline AI App",
    "PocketBiz",
    "Kotlin Jetpack Compose",
    "Business Automation",
  ],
  authors: [{ name: profileConfig.brandName }],
  creator: profileConfig.brandName,
  openGraph: {
    type: "website",
    locale: "en_US",
    title: siteTitle,
    description: siteDescription,
    siteName: `${profileConfig.brandName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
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
      className={`${inter.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#080B14] text-[#F8FAFC] flex flex-col">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#3B82F6] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
