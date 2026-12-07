import type { Metadata } from "next";
import { LanguageProvider } from "@/components/LanguageProvider";
import { SnowfallOverlay } from "@/components/SnowfallOverlay";
import { SnowProvider } from "@/components/SnowProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Python Catalog | Benjie Code Camp",
  description:
    "Explore interactive Python courses, skill paths, career paths, and guided projects from beginner foundations to machine learning and web APIs.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-[#10162F] font-sans selection:bg-[#FFD300] selection:text-[#10162F]">
        <LanguageProvider>
          <SnowProvider>
            <SnowfallOverlay />
            {children}
          </SnowProvider>
        </LanguageProvider>
      </body>
    </html>
  );
}
