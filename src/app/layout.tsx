import type { Metadata } from "next";
import { fontMono, fontSans } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Personal portfolio",
};

// Root layout: envolve TODAS as páginas (inclusive o /studio).
// Por isso aqui só ficam <html>, <body> e as fontes; Header e Footer ficam na home.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontSans.variable} ${fontMono.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
