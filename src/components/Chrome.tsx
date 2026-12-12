"use client";

import { useEffect, useState } from "react";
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

const IKON_NAV: Record<string, string> = {
  "/": "M3 11.5 12 4l9 7.5M5.5 10v9.5h13V10",
  "/info-gempa": "M3 12h4l2.5-6 4 12L16 12h5",
  "/edukasi": "M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5Zm0 0v15",
  "/cek-kesiapsiagaan": "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6Zm-3 9 2.2 2.2L15.5 10",
  "/metode": "M5 4h14M5 12h14M5 20h14M9 4v4M15 10v4M8 18v4",
};

export function Header() {
  const [menuTerbuka, setMenuTerbuka] = useState(false);
  const { lang, theme, t, setLang, toggleTheme } = usePreferences();
  const pathname = usePathname();

  useEffect(() => {
    if (!menuTerbuka) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuTerbuka(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [menuTerbuka]);

  const nav = [
    { href: "/", label: t.nav.beranda },
    { href: "/info-gempa", label: t.nav.infoGempa },
    { href: "/edukasi", label: t.nav.edukasi },
    { href: "/cek-kesiapsiagaan", label: t.nav.cek },
    { href: "/metode", label: t.nav.metode },
  ];

  return (
    <>
    <header className="fixed inset-x-0 top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur transition-colors dark:border-slate-800 dark:bg-slate-950/90">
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
          <button
            type="button"
            onClick={() => setMenuTerbuka(true)}
            aria-label={t.chrome.bukaMenu}
            aria-expanded={menuTerbuka}
            className="rounded-full border border-slate-300 p-2 text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>
        </div>

        <nav className="order-3 hidden w-full flex-wrap justify-center gap-1 text-sm lg:order-2 lg:flex lg:w-auto">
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
      <div
        aria-hidden={!menuTerbuka}
        onClick={() => setMenuTerbuka(false)}
        className={
          menuTerbuka
            ? "fixed inset-0 z-30 bg-slate-950/60 opacity-100 backdrop-blur-[2px] transition-opacity duration-300 lg:hidden"
            : "pointer-events-none fixed inset-0 z-30 bg-slate-950/60 opacity-0 transition-opacity duration-300 lg:hidden"
        }
      />
      <aside
        aria-label={t.chrome.menu}
        className={
          menuTerbuka
            ? "fixed inset-y-0 left-0 z-40 flex w-[85vw] max-w-sm translate-x-0 flex-col bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-slate-900 lg:hidden"
            : "fixed inset-y-0 left-0 z-40 flex w-[85vw] max-w-sm -translate-x-full flex-col bg-white shadow-2xl transition-transform duration-300 ease-out dark:bg-slate-900 lg:hidden"
        }
      >
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <span className="text-sm font-extrabold uppercase tracking-[0.2em] text-slate-900 dark:text-white">
            {t.chrome.menu}
          </span>
          <button
            type="button"
            onClick={() => setMenuTerbuka(false)}
            aria-label={t.chrome.tutupMenu}
            className="rounded-full p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto px-4 py-4">
          {nav.map((item) => {
            const aktif =
              item.href === "/"
                ? pathname === "/"
                : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuTerbuka(false)}
                aria-current={aktif ? "page" : undefined}
                className={
                  aktif
                    ? "flex items-center gap-3 rounded-2xl bg-red-50 px-4 py-3.5 font-bold uppercase tracking-wide text-red-700 dark:bg-red-950 dark:text-red-300"
                    : "flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3.5 font-semibold uppercase tracking-wide text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:bg-slate-800/70 dark:text-slate-300 dark:hover:bg-slate-800 dark:hover:text-white"
                }
              >
                <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={IKON_NAV[item.href]} />
                </svg>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-4 border-t border-slate-200 px-5 py-5 dark:border-slate-800">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              {t.chrome.pilihBahasa}
            </p>
            <div
              className="mt-2 flex rounded-full border border-slate-300 p-1 text-sm font-bold dark:border-slate-700"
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
                      ? "flex-1 rounded-full bg-red-600 px-3 py-2 text-white transition"
                      : "flex-1 rounded-full px-3 py-2 text-slate-500 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }
                >
                  {l === "id" ? "🇮🇩 ID" : "🇬🇧 EN"}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">
              {t.chrome.pilihTema}
            </p>
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "dark" ? t.chrome.temaTerang : t.chrome.temaGelap}
              aria-pressed={theme === "dark"}
              className="flex w-16 items-center rounded-full border border-slate-300 p-1 transition dark:border-slate-700"
            >
              <span
                className={
                  theme === "dark"
                    ? "ml-auto rounded-full bg-slate-700 p-1.5 text-amber-300 transition-all"
                    : "rounded-full bg-amber-100 p-1.5 text-amber-600 transition-all"
                }
              >
                {theme === "dark" ? <IkonBulan /> : <IkonMatahari />}
              </span>
            </button>
          </div>
        </div>
      </aside>
    </>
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
