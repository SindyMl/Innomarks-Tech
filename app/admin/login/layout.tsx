import type { Metadata } from "next";

/**
 * Login layout — noindex metadata (the login page itself is a client
 * component, which can't export metadata, so it lives here).
 * Pass-through: renders children directly.
 */
export const metadata: Metadata = {
  title: "Admin Login",
  description: "Innomarks Tech internal portal — sign in.",
  robots: { index: false, follow: false },
};

export default function LoginLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <>{children}</>;
}
