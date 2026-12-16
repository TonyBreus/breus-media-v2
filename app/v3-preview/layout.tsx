import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import "@/components/v3/v3-theme.css";
import { V3ThemeProvider } from "@/components/v3/V3ThemeProvider";
import { V3Header } from "@/components/v3/V3Header";
import { FloatingContactDock } from "@/components/v3/FloatingContactDock";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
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
        <V3Header showDiscussButton={false} />
        {children}
        <FloatingContactDock />
      </V3ThemeProvider>
    </div>
  );
}
