import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vardhan Debariki | Full Stack Developer",
  description:
    "Portfolio of Vardhan Debariki — Full Stack Developer focused on Java, Spring Boot, React, Next.js, TypeScript and PostgreSQL.",
  keywords: [
    "Vardhan Debariki",
    "Full Stack Developer",
    "Java Developer",
    "Spring Boot Developer",
    "React Developer",
    "Next.js",
    "PostgreSQL"
  ],
  openGraph: {
    title: "Vardhan Debariki | Full Stack Developer",
    description:
      "Full Stack Developer focused on Java, Spring Boot, React, Next.js, TypeScript and PostgreSQL.",
    type: "website"
  }
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}