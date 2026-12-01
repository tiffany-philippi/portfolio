// Keep the CSS variable names: src/styles/theme.css depends on them.
import { Inclusive_Sans, Inconsolata } from "next/font/google";

// Headings and body text
export const fontSans = Inclusive_Sans({
  subsets: ["latin"],
  variable: "--font-sans-family",
  display: "swap",
});

// Nav, buttons, subtitles, labels
export const fontMono = Inconsolata({
  subsets: ["latin"],
  variable: "--font-mono-family",
  display: "swap",
});
