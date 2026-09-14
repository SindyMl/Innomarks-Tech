import type { Metadata } from "next";

/**
 * Admin section layout — keeps the internal portal out of search indexes.
 * A pass-through layout: each admin page renders its own chrome.
 */
export const metadata: Metadata = {
  title: {
    default: "Lead Portal",
    template: "%s · Innomarks Tech",
  },
  robots: { index: false, follow: false },
};

export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
