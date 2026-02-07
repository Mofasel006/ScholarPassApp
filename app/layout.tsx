import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { AuthCookieSync } from "@/components/auth";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ScholarPass - AI-Powered Personalized Learning",
  description: "Master any subject with AI-generated roadmaps, study buddies, and personalized learning paths",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <AuthCookieSync />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
