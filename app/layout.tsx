import type { Metadata } from "next";
import { Martian_Mono } from "next/font/google";

import Loader from "./components/loader";
import { site } from "./data/site";
import "./globals.css";

const martianMono = Martian_Mono({
  variable: "--font-martian",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  authors: [{ name: site.name, url: site.linkedin }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body
        className={`${martianMono.variable} font-sans text-base leading-relaxed antialiased`}
      >
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-sheet"
        >
          Skip to content
        </a>
        {children}
        <Loader />
      </body>
    </html>
  );
}
