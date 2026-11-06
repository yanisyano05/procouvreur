import type { Metadata } from "next";
import { Inter, Manrope, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/providers/MotionProvider";
import { FloatingNav } from "@/components/layout/FloatingNav";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/lib/site-content";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: `${SITE.name} — ${SITE.baseline}`,
  description:
    "Rénovation de toiture, démoussage, traitement de charpente, pose de fenêtres de toit et ravalement. Devis gratuit à Bordeaux et en Gironde.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${inter.variable} ${manrope.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full">
        <MotionProvider>
          <FloatingNav />
          {children}
          <Toaster position="top-center" richColors />
        </MotionProvider>
      </body>
    </html>
  );
}
