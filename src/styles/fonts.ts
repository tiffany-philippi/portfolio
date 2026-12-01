// Placeholder fonts. Keep the CSS variable names: src/styles/theme.css depends on them.
import { Inter, JetBrains_Mono } from "next/font/google";

// Headings and body text
export const fontSans = Inter({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

// Nav, buttons, subtitles
export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono-family",
  display: "swap",
});
