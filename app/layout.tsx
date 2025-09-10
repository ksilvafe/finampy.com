import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Finampy",
  description: "Consultoria em transformação digital",
  icons: {
    // Use the existing image in /public as favicon and touch icon
    icon: [
      { url: "/mini-icon.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/mini-icon.png",
    apple: "/mini-icon.png",
  },
};

// Viewport must be exported separately (Next.js App Router)
export const viewport = "width=device-width, initial-scale=1";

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
        {children}
      </body>
    </html>
  );
}
