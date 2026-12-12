import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/Logo";
import "./globals.css";

export const metadata: Metadata = {
  title: "SultengSiaga — Info Gempa & Kesiapsiagaan Sulawesi Tengah",
  description:
    "Dashboard publik informasi gempa BMKG, edukasi kebencanaan, dan cek kesiapsiagaan sekolah/kampus di Sulawesi Tengah. Tanpa login, gratis untuk masyarakat.",
};

const NAV = [
  { href: "/", label: "Beranda" },
  { href: "/info-gempa", label: "Info Gempa" },
  { href: "/edukasi", label: "Edukasi" },
  { href: "/cek-kesiapsiagaan", label: "Cek Kesiapsiagaan" },
  { href: "/metode", label: "Metode" },
];

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col bg-slate-50 font-sans text-slate-900 antialiased">
        <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
          <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2 px-4 py-3">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-extrabold tracking-tight"
            >
              <Logo />
              <span>
                Sulteng<span className="text-red-600">Siaga</span>
              </span>
            </Link>
            <nav className="flex flex-wrap gap-1 text-sm">
              {NAV.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-full px-3 py-1.5 font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </header>
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-5xl space-y-2 px-4 py-6 text-sm text-slate-500">
            <p>
              Sumber data gempa:{" "}
              <a className="font-medium text-slate-700 underline" href="https://www.bmkg.go.id" target="_blank" rel="noreferrer">
                BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)
              </a>
              .
            </p>
            <p>
              SultengSiaga adalah media informasi dan edukasi, <strong>bukan</strong> sistem
              peringatan dini. Untuk informasi resmi dan arahan keselamatan, ikuti BMKG, BNPB,
              dan BPBD setempat. Keadaan darurat: hubungi <strong>112</strong>.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
