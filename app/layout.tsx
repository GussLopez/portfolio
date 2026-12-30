import type { Metadata } from "next";
import { Geist, Geist_Mono, Gilda_Display } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/animate-ui/components/animate/tooltip";
import Navbar from "@/components/ui/navbar";
import Footer from "@/components/ui/Footer";
import { ScrollProgress } from "@/components/ui/scroll-progress";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const gilda = Gilda_Display({
  variable: "--font-gilda",
  subsets: ["latin"],
  weight: ["400"]
})
export const metadata: Metadata = {
  title: "Gustavo López - guslopez.dev",
  description: "a Software Engineering, studying",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${gilda.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full flex flex-col bg-background selection:bg-orange-300 selection:text-black dark:selection:bg-orange-500 dark:selection:text-white"
      >
        <ThemeProvider attribute={'class'} enableSystem>
          <TooltipProvider>
            {children}
            <Navbar />
            <ScrollProgress />
          </TooltipProvider>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
