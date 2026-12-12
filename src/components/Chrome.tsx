"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Logo from "@/components/Logo";
import { usePreferences } from "@/components/Preferences";
import type { Lang } from "@/lib/i18n";

function IkonMatahari() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
    </svg>
  );
}

function IkonBulan() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
    </svg>
  );
}

export function Header() {
  const { lang, theme, t, setLang, toggleTheme } = usePreferences();
  const pathname = usePathname();

  const nav = [
    { href: "/", label: t.nav.beranda },
    { href: "/info-gempa", label: t.nav.infoGempa },
    { href: "/edukasi", label: t.nav.edukasi },
    { href: "/cek-kesiapsiagaan", label: t.nav.cek },
    { href: "/metode", label: t.nav.metode },
  ];

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur transition-colors dark:border-slate-800 dark:bg-slate-950/90">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-2 px-4 py-3 lg:grid lg:grid-cols-[auto_1fr_auto]">
        <Link
          href="/"
          className="group flex items-center gap-2 text-lg font-extrabold tracking-tight text-slate-900 dark:text-white"
        >
          <span className="transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            <Logo />
          </span>
          <span>
            Sulteng<span className="text-red-600 dark:text-red-400">Siaga</span>
          </span>
        </Link>

        <div className="ml-auto flex items-center gap-2 lg:order-3 lg:ml-0">
          <div
            className="flex rounded-full border border-slate-300 p-0.5 text-xs font-bold dark:border-slate-700"
            role="group"
            aria-label={t.chrome.bahasa}
          >
            {(["id", "en"] as Lang[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLang(l)}
                aria-pressed={lang === l}
                className={
                  lang === l
                    ? "rounded-full bg-red-600 px-2.5 py-1 text-white transition"
                    : "rounded-full px-2.5 py-1 text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.chrome.temaTerang : t.chrome.temaGelap}
            aria-pressed={theme === "dark"}
            className="rounded-full border border-slate-300 p-2 text-slate-600 transition hover:rotate-12 hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-amber-300 dark:hover:bg-slate-800 dark:hover:text-amber-200"
          >
            {theme === "dark" ? <IkonMatahari /> : <IkonBulan />}
          </button>
        </div>

        <nav className="order-3 flex w-full flex-wrap justify-center gap-1 text-sm lg:order-2 lg:w-auto">
          {nav.map((item) => {
            const aktif =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={aktif ? "page" : undefined}
                className={
                  aktif
                    ? "rounded-full bg-red-50 px-3 py-1.5 font-semibold text-red-700 transition dark:bg-red-950 dark:text-red-300"
                    : "rounded-full px-3 py-1.5 font-medium text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const { t } = usePreferences();
  return (
    <footer className="border-t border-slate-200 bg-white transition-colors dark:border-slate-800 dark:bg-slate-950">
      <div className="mx-auto max-w-5xl space-y-2 px-4 py-6 text-sm text-slate-500 dark:text-slate-400">
        <p>
          {t.chrome.sumberData}{" "}
          <a
            className="font-medium text-slate-700 underline dark:text-slate-200"
            href="https://www.bmkg.go.id"
            target="_blank"
            rel="noreferrer"
          >
            BMKG (Badan Meteorologi, Klimatologi, dan Geofisika)
          </a>
          .
        </p>
        <p>
          {t.chrome.disclaimerA} <strong>{t.chrome.disclaimerBukan}</strong>{" "}
          {t.chrome.disclaimerB} <strong>112</strong>.
        </p>
      </div>
    </footer>
  );
}
