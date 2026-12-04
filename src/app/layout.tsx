import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Krishna Smaran Kumar | Full-Stack Developer & Creative Technologist",
  description:
    "Explore the portfolio of Krishna Smaran Kumar — a developer exploring full-stack engineering, artificial intelligence, privacy research and creative technology.",
  keywords: [
    "Krishna Smaran Kumar",
    "Full-Stack Developer",
    "Privacy Engineering",
    "PII-Guard",
    "AI/ML",
    "Creative Technologist",
    "PES University",
    "Bengaluru",
  ],
  authors: [{ name: "Krishna Smaran Kumar" }],
  openGraph: {
    title: "Krishna Smaran Kumar | Full-Stack Developer & Creative Technologist",
    description:
      "Explore the portfolio of Krishna Smaran Kumar — a developer exploring full-stack engineering, artificial intelligence, privacy research and creative technology.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "Krishna Smaran Kumar | Full-Stack Developer & Creative Technologist",
    description:
      "Explore the portfolio of Krishna Smaran Kumar — full-stack engineering, AI, privacy research, and creative technology.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#101010] text-[#F4F1EA] antialiased selection:bg-[#EF654A] selection:text-[#101010]">
        <div className="grain-overlay" aria-hidden="true" />
        {children}
      </body>
    </html>
  );
}
