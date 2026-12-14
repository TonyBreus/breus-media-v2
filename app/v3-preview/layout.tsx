import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "@/components/v3/v3-theme.css";
import { V3ThemeProvider } from "@/components/v3/V3ThemeProvider";
import { V3AmbientBackdrop } from "@/components/v3/V3AmbientBackdrop";
import { V3Header } from "@/components/v3/V3Header";
import { FloatingContactDock } from "@/components/v3/FloatingContactDock";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Breus Media — Съёмка в Грузии и веб-решения",
  description:
    "Аэросъёмка 4K и FPV, 360°-туры, видео для бизнеса, интерактивные сайты, ИИ-упаковка и 3D-планы в Тбилиси и по всей Грузии.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function V3PreviewLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className={`${manrope.className} ${manrope.variable}`}>
      <V3ThemeProvider>
        <V3AmbientBackdrop />
        <div className="flex min-h-dvh flex-col lg:h-dvh lg:overflow-hidden">
          <V3Header showDiscussButton={false} />
          {children}
        </div>
        <FloatingContactDock />
      </V3ThemeProvider>
    </div>
  );
}
