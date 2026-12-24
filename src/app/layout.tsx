import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navigation from "@/components/Navigation";
import DelayedScroll from "@/components/DelayedScroll";
import { ThemeProvider } from "@/components/ThemeProvider";
import { DEFAULT_THEME_ID, THEME_INIT_SCRIPT } from "@/lib/themes";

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
  description:
    "Experience the thrill of high-performance racing with Impulsifier Racing. Join us on the track and witness speed, precision, and passion.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#08080a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme={DEFAULT_THEME_ID} suppressHydrationWarning>
      <head>
        <script
          id="impulsifier-theme-init"
          dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }}
        />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <ThemeProvider>
          <DelayedScroll />
          <Navigation />
          <main style={{ paddingTop: "calc(5rem + env(safe-area-inset-top, 0px))" }}>
            {children}
          </main>
        </ThemeProvider>
      </body>
    </html>
  );
}
