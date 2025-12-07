import type { Metadata } from "next";
import "./globals.css";
import { LoadingScanner } from "../features/scanner/LoadingScanner";
import { CustomCursor } from "../features/cursor/CustomCursor";
import { Orb } from "../shared/ui/Orb";
import { ThemeToggle } from "../features/theme/ThemeToggle";
import { CyberPlayer } from "../features/player/CyberPlayer";


export const metadata: Metadata = {
  title: "Никита | Full-stack Developer",
  description: "Cyberpunk portfolio 2077",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-bg text-text font-mono">
        <LoadingScanner />
        <CustomCursor />
        <Orb size="500px" top="5%" left="5%" />
        <Orb size="700px" bottom="5%" right="5%" delay={-12} />
        <ThemeToggle />
        <CyberPlayer />
        {children}
      </body>
    </html>
  );
}