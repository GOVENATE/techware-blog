import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import { Suspense } from "react";
import { UserMenu } from "@/components/UserMenu";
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
  title: "TECHWARE Blog",
  description: "Artículos de tecnología del equipo de TECHWARE",
};

// Lo que comparten todas las páginas: menú y pie
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <header className="sticky top-0 z-10 bg-[#f7f5f0]/80 backdrop-blur-md">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5">
            <Link href="/" className="whitespace-nowrap text-lg font-medium tracking-tight">
              <span aria-hidden>✦ </span>TECHWARE
            </Link>
            {/* Lee la cookie en cada visita, por eso va dentro de Suspense */}
            <Suspense fallback={null}>
              <UserMenu />
            </Suspense>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
        <footer className="mt-10 bg-neutral-900 text-sm text-neutral-400">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-8">
            <p className="text-lg font-medium text-white">
              <span aria-hidden className="text-lime-300">✦ </span>TECHWARE
            </p>
            <p>Ideas y aprendizajes de nuestro equipo.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
