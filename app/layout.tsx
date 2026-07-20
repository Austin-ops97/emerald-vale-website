import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
});

const cormorant = localFont({
  src: "./fonts/cormorant-garamond-latin.woff2",
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Emerald Vale | Software, Websites & Digital Growth",
    template: "%s | Emerald Vale",
  },
  description:
    "Emerald Vale builds custom software, SaaS products, high-performance websites, digital marketing systems, and NexaPOS—the all-in-one business platform.",
  keywords: [
    "custom software",
    "SaaS development",
    "web design",
    "digital marketing",
    "point of sale",
    "NexaPOS",
    "business software",
  ],
  authors: [{ name: "Emerald Vale" }],
  creator: "Emerald Vale",
  openGraph: {
    title: "Emerald Vale | Build the business behind the brand.",
    description:
      "Software, websites, digital growth, and an all-in-one commerce platform under one accountable technology partner.",
    siteName: "Emerald Vale",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Emerald Vale",
    description: "Digital systems for ambitious businesses.",
  },
  icons: {
    icon: "/favicon.png",
    shortcut: "/favicon.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#060908",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
