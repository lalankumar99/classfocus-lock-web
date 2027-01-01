import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ClassFocus Lock — Distraction-Free Online Class Lock",
  description:
    "A lightweight Android app that locks your phone onto your selected study app during scheduled online classes, blocks social media distractions, and keeps incoming calls allowed.",
  // TODO: You can unlock/add Open Graph social preview images and custom domain metadata here later
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-canvas text-ink">
        {children}
      </body>
    </html>
  );
}
