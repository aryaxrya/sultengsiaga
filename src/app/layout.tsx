import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";
import { PreferencesProvider, SKRIP_AWAL } from "@/components/Preferences";
import "./globals.css";

export const metadata: Metadata = {
  title: "SultengSiaga — Info Gempa & Kesiapsiagaan Sulawesi Tengah",
  description:
    "Dashboard publik informasi gempa BMKG, edukasi kebencanaan, dan cek kesiapsiagaan sekolah/kampus di Sulawesi Tengah. Tanpa login, gratis untuk masyarakat.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Terapkan tema/bahasa tersimpan sebelum paint agar tidak berkedip. */}
        <script dangerouslySetInnerHTML={{ __html: SKRIP_AWAL }} />
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <PreferencesProvider>
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">
            {children}
          </main>
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
