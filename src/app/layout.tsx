import type { Metadata } from "next";
import {
  Geist_Mono,
  Sofia_Sans,
  Sofia_Sans_Extra_Condensed,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
// import VideoToggle from "@/components/VideoToggle/VideoToggle";
import { Analytics } from "@vercel/analytics/react";
import { ColorProvider } from "@/lib/provider/ColorProvider";

const sofiaSans = Sofia_Sans({
  variable: "--font-body",
  subsets: ["latin"],
});

const sofiaPoster = Sofia_Sans_Extra_Condensed({
  variable: "--font-poster",
  weight: "900",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://portfolio-app-lac-three.vercel.app"),
  openGraph: { type: "website", siteName: "Joseph Caballero" },
  twitter: { card: "summary_large_image" },
  title: "Joseph Caballero | Full-Stack Software Engineer",
  description:
    "Joseph Caballero is a full-stack software engineer who has worked across banking, government, healthcare, startups, and education.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <Analytics />
      <body
        className={`${sofiaSans.variable} ${sofiaPoster.variable} ${geistMono.variable} antialiased`}
      >
        <ColorProvider>
          <Header />
          {children}
          {/* <VideoToggle /> */}
          <Footer />
        </ColorProvider>
      </body>
    </html>
  );
}
