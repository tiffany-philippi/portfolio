import type { Metadata } from "next";
import { fontMono, fontSans } from "@/styles/fonts";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tiffanyphilippi.com"),
  title: "Tiffany Philippi, Frontend Engineer",
  description:
    "Frontend engineer who designs and builds web and mobile apps, from the first sketch in Figma to production.",
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Tiffany Philippi",
    title: "Tiffany Philippi, Frontend Engineer",
    description: "I build the kind of apps I used to only click on.",
  },
  twitter: {
    card: "summary_large_image",
  },
};

// Also wraps /studio, so Header and Footer live in the home page.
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
