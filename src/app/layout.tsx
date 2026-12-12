import type { Metadata } from "next";
import { Footer, Header } from "@/components/Chrome";
import { PreferencesProvider, SKRIP_AWAL } from "@/components/Preferences";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://sultengsiaga.vercel.app"),
  title: "SultengSiaga — Info Gempa & Kesiapsiagaan Sulawesi Tengah",
  description:
    "Dashboard publik informasi gempa BMKG, edukasi kebencanaan, dan cek kesiapsiagaan sekolah/kampus di Sulawesi Tengah. Tanpa login, gratis untuk masyarakat.",
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "SultengSiaga",
    title: "SultengSiaga — Info Gempa & Kesiapsiagaan Sulawesi Tengah",
    description:
      "Dashboard publik informasi gempa BMKG, edukasi kebencanaan, dan cek kesiapsiagaan sekolah/kampus di Sulawesi Tengah.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Beranda SultengSiaga: info gempa dan kesiapsiagaan untuk Sulawesi Tengah",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SultengSiaga — Info Gempa & Kesiapsiagaan Sulawesi Tengah",
    description:
      "Dashboard publik informasi gempa BMKG, edukasi kebencanaan, dan cek kesiapsiagaan sekolah/kampus di Sulawesi Tengah.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="dark" suppressHydrationWarning>
      <head>
        {/* Terapkan tema/bahasa tersimpan sebelum paint agar tidak berkedip. */}
        <script dangerouslySetInnerHTML={{ __html: SKRIP_AWAL }} />
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased dark:bg-slate-950 dark:text-slate-100">
        <PreferencesProvider>
          <Header />
          <main className="mx-auto w-full max-w-5xl flex-1 px-4 pb-8 pt-24">
            {children}
          </main>
          <Footer />
        </PreferencesProvider>
      </body>
    </html>
  );
}
