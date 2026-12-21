import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
// @ts-expect-error: Next.js handles CSS side-effect imports
import "./globals.css";
import Navigation from "@/components/Navigation";
import DelayedScroll from "@/components/DelayedScroll";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Impulsifier Racing | High Performance Racing Team",
  description: "Experience the thrill of high-performance racing with Impulsifier Racing. Join us on the track and witness speed, precision, and passion.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <DelayedScroll />
        <Navigation />
        <main className="pt-20">{children}</main>
      </body>
    </html>
  );
}