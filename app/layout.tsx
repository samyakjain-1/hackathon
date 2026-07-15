import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dishwise",
  description: "Find dishes that match your dietary needs.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <main className="mx-auto min-h-screen max-w-3xl px-5 py-12 sm:px-8">
          <header className="mb-10">
            <Link className="text-sm font-semibold tracking-wide text-emerald-700" href="/">
              DISHWISE
            </Link>
          </header>
          {children}
        </main>
      </body>
    </html>
  );
}
