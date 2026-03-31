import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Aiviio - Master Generative AI & Copilot",
  description: "AI-powered EdTech platform for Generative AI and GitHub Copilot training.",
  icons: {
    icon: '/favicon.svg',
  },
};

import { SmoothScroll } from "@/components/ui/SmoothScroll";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={inter.variable}>
      <body
        className={`antialiased bg-background text-foreground font-sans ${inter.className}`}
        suppressHydrationWarning
      >
        <ScrollProgress />
        <SmoothScroll />
        {children}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              document.addEventListener('contextmenu', (e) => e.preventDefault());
            `,
          }}
        />
      </body>
    </html>
  );
}
