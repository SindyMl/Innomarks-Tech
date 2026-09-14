import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

/* Inter with tabular numerals — clean, modern sans-serif per the brand direction. */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: {
    default: "Innomarks Tech — Technology & Business Consulting",
    template: "%s · Innomarks Tech",
  },
  description:
    "Innomarks Tech (Pty) Ltd is a technology and business consulting division helping businesses improve efficiency, adopt innovative technologies, and make informed decisions.",
  keywords: [
    "technology consulting",
    "digital transformation",
    "business automation",
    "data analytics",
    "software development",
    "cybersecurity",
    "South Africa",
    "Midrand",
  ],
  openGraph: {
    title: "Innomarks Tech — Technology & Business Consulting",
    description:
      "Technology and business consulting that helps you improve efficiency, adopt innovative technologies, and make informed decisions.",
    type: "website",
    locale: "en_ZA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-navy-950 font-sans text-slate-300 antialiased">
        {children}
      </body>
    </html>
  );
}
