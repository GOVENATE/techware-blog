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
        <header className="sticky top-3 z-10 px-3">
          <nav className="mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full border border-white/60 bg-white/70 py-2 pl-4 pr-2 sm:pl-6 sm:pr-3 shadow-lg shadow-emerald-950/5 backdrop-blur-xl">
            <Link href="/" className="whitespace-nowrap font-serif text-lg font-black sm:text-2xl tracking-tight text-emerald-950">
              TECHWARE <span className="italic text-emerald-600">Blog</span>
            </Link>
            {/* Lee la cookie en cada visita, por eso va dentro de Suspense */}
            <Suspense fallback={null}>
              <UserMenu />
            </Suspense>
          </nav>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-10">{children}</main>
        <footer className="border-t border-gray-200 py-6 text-center text-sm text-gray-500">
          TECHWARE Blog
        </footer>
      </body>
    </html>
  );
}
