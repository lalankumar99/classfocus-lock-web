import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const viewport: Viewport = {
  themeColor: "#f4f7fb",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://classfocus-lock-web.vercel.app"),
  title: "ClassFocus Lock — Distraction-Free Online Class Lock",
  description:
    "A lightweight Android app that locks your phone onto your selected study app during scheduled online classes, blocks social media distractions, and keeps incoming calls allowed.",
  keywords: [
    "ClassFocus Lock",
    "online class focus app",
    "study app lock",
    "distraction free study android",
    "student focus timer",
  ],
  openGraph: {
    title: "ClassFocus Lock — Distraction-Free Online Class Lock",
    description:
      "Lock your phone onto your selected study app during online classes. Blocks Instagram & social media while keeping incoming calls allowed.",
    url: "https://classfocus-lock-web.vercel.app",
    siteName: "ClassFocus Lock",
    type: "website",
    // TODO: You can unlock/add a custom preview image (public/og-image.png) here later
  },
  twitter: {
    card: "summary_large_image",
    title: "ClassFocus Lock — Distraction-Free Online Class Lock",
    description:
      "Lightweight 100% offline-first Android app for distraction-free online classes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="font-sans antialiased min-h-screen bg-[#f4f7fb] text-[#0f172a] selection:bg-blue-600/15 selection:text-blue-900">
        {children}
      </body>
    </html>
  );
}
