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
    default: "Innomarks Tech — Marketing & Growth Services",
    template: "%s · Innomarks Tech",
  },
  description:
    "Innomarks Tech (Pty) Ltd is a marketing and growth division helping businesses grow their visibility, acquire more customers, and build brands people remember.",
  keywords: [
    "digital marketing",
    "marketing strategy",
    "content marketing",
    "social media marketing",
    "SEO",
    "performance marketing",
    "branding",
    "marketing automation",
    "South Africa",
    "Midrand",
  ],
  openGraph: {
    title: "Innomarks Tech — Marketing & Growth Services",
    description:
      "Marketing and growth services that help you grow your visibility, acquire more customers, and build a brand people remember.",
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
