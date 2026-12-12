"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { TEKS, type Lang, type Teks } from "@/lib/i18n";

export type Theme = "light" | "dark";

type Preferences = {
  lang: Lang;
  theme: Theme;
  t: Teks;
  setLang: (lang: Lang) => void;
  toggleTheme: () => void;
};

const PreferencesContext = createContext<Preferences>({
  lang: "id",
  theme: "dark",
  t: TEKS.id,
  setLang: () => {},
  toggleTheme: () => {},
});

export const KUNCI_LANG = "sultengsiaga-lang";
export const KUNCI_TEMA = "sultengsiaga-theme";

/** Skrip kecil yang dijalankan sebelum paint agar tidak ada kedipan tema/bahasa. */
export const SKRIP_AWAL = `(function(){try{
var tema=localStorage.getItem("${KUNCI_TEMA}");
document.documentElement.classList.toggle("dark",tema!=="light");
var lang=localStorage.getItem("${KUNCI_LANG}");
if(lang==="en"||lang==="id"){document.documentElement.lang=lang;}
}catch(e){}})();`;

/* Penyimpanan eksternal sederhana di atas localStorage.
   Snapshot server selalu default (Indonesia + gelap) agar hidrasi aman;
   hanya pilihan "light" tersimpan yang mengalahkan default gelap. */
const pendengar = new Set<() => void>();

function berlangganan(callback: () => void): () => void {
  pendengar.add(callback);
  window.addEventListener("storage", callback);
  return () => {
    pendengar.delete(callback);
    window.removeEventListener("storage", callback);
  };
}

function umumkan() {
  for (const callback of pendengar) callback();
}

function bacaLang(): Lang {
  try {
    return localStorage.getItem(KUNCI_LANG) === "en" ? "en" : "id";
  } catch {
    return "id";
  }
}

function bacaTema(): Theme {
  try {
    return localStorage.getItem(KUNCI_TEMA) === "light" ? "light" : "dark";
  } catch {
    return "dark";
  }
}

const langServer = (): Lang => "id";
const temaServer = (): Theme => "dark";

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(berlangganan, bacaLang, langServer);
  const theme = useSyncExternalStore(berlangganan, bacaTema, temaServer);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const setLang = useCallback((baru: Lang) => {
    try {
      localStorage.setItem(KUNCI_LANG, baru);
    } catch {}
    umumkan();
  }, []);

  const toggleTheme = useCallback(() => {
    const baru: Theme = bacaTema() === "dark" ? "light" : "dark";
    try {
      localStorage.setItem(KUNCI_TEMA, baru);
    } catch {}
    umumkan();
  }, []);

  const nilai = useMemo<Preferences>(
    () => ({ lang, theme, t: TEKS[lang], setLang, toggleTheme }),
    [lang, theme, setLang, toggleTheme],
  );

  return (
    <PreferencesContext.Provider value={nilai}>
      {children}
    </PreferencesContext.Provider>
  );
}

export function usePreferences(): Preferences {
  return useContext(PreferencesContext);
}
