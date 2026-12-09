import "./globals.css";
import "./components.css";
import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";

const mona = Mona_Sans({ subsets: ["latin"], axes: ["wdth"], variable: "--font-mona", display: "swap" });

const description = "Software engineer in Gurugram building full-stack products and AI tools that show their sources.";

export const viewport: Viewport = { themeColor: "#F4F3EF", colorScheme: "light" };

export const metadata: Metadata = {
  metadataBase: new URL("https://www.paulnixon.in"),
  title: "Nixon Paul, software engineer",
  description,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Nixon Paul", title: "Nixon Paul, software engineer", description },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={mona.variable}>
      <body>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:bg-ink focus:px-4 focus:py-3 focus:text-paper"
        >
          Skip to content
        </a>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
