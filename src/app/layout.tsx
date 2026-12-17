import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Raj Nidhi Layout | Vision Ventures — Premium Residential Plots in Mysuru",
  description:
    "Discover Raj Nidhi Layout by Vision Ventures — 22 exclusive residential plots in Mysuru, Karnataka. Well-connected, thoughtfully planned, premium development near Mysore–Bangalore Expressway.",
  keywords:
    "Raj Nidhi Layout, Vision Ventures, residential plots Mysuru, plots near Mysore Bangalore highway, Kanakadasanagar plots, Mysuru real estate",
  openGraph: {
    title: "Raj Nidhi Layout | Vision Ventures",
    description: "22 exclusive residential plots in Mysuru, Karnataka.",
    type: "website",
    locale: "en_IN",
    siteName: "Vision Ventures",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${inter.variable} ${playfair.variable}`}>
      <body>{children}</body>
    </html>
  );
}
