import type { Metadata, Viewport } from "next";
import "@fontsource/fredoka/500.css";
import "@fontsource/fredoka/600.css";
import "@fontsource/nunito-sans/400.css";
import "@fontsource/nunito-sans/600.css";
import "@fontsource/nunito-sans/700.css";
import "@fontsource/nunito-sans/800.css";
import "./globals.css";
import { PlayerProvider } from "@/lib/player";
import { ProgressProvider } from "@/lib/progress";
import { SoundProvider } from "@/lib/sound";

export const metadata: Metadata = {
  title: "Digital Footprint Adventure",
  description: "Help Digi find 4 Cyber Stars in a safe, friendly digital adventure for Grades 1–3.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#073D4B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <SoundProvider>
          <PlayerProvider>
            <ProgressProvider>{children}</ProgressProvider>
          </PlayerProvider>
        </SoundProvider>
      </body>
    </html>
  );
}
