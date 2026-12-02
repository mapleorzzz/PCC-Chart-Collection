"use client";
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

export type Locale = "ja" | "en" | "zh-CN" | "zh-TW";
const messages = {
  ja: { home: "ホーム", charts: "譜面一覧", projects: "企画一覧", about: "このサイトについて", wiki: "WIKI ↗", discord: "DISCORD ↗", language: "言語" },
  en: { home: "HOME", charts: "CHARTS", projects: "PROJECTS", about: "ABOUT", wiki: "WIKI ↗", discord: "DISCORD ↗", language: "Language" },
  "zh-CN": { home: "首页", charts: "谱面列表", projects: "企划列表", about: "关于本站", wiki: "WIKI ↗", discord: "DISCORD ↗", language: "语言" },
  "zh-TW": { home: "首頁", charts: "譜面列表", projects: "企劃列表", about: "關於本站", wiki: "WIKI ↗", discord: "DISCORD ↗", language: "語言" },
} satisfies Record<Locale, Record<string, string>>;
type Key = keyof typeof messages.ja;
type ContextValue = { locale: Locale; setLocale: (locale: Locale) => void; t: (key: Key) => string };
const LanguageContext = createContext<ContextValue | null>(null);
const STORAGE_KEY = "pcc-language";

function detectLocale(): Locale {
  if (typeof navigator === "undefined") return "ja";
  const lang = navigator.language.toLowerCase();
  if (lang.startsWith("zh")) return lang.includes("tw") || lang.includes("hk") || lang.includes("mo") ? "zh-TW" : "zh-CN";
  return lang.startsWith("en") ? "en" : "ja";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ja");
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      setLocaleState(saved === "ja" || saved === "en" || saved === "zh-CN" || saved === "zh-TW" ? saved : detectLocale());
    } catch { setLocaleState(detectLocale()); }
  }, []);
  useEffect(() => { document.documentElement.lang = locale; }, [locale]);
  const setLocale = (next: Locale) => {
    setLocaleState(next);
    try { window.localStorage.setItem(STORAGE_KEY, next); } catch { /* Storage may be disabled. */ }
  };
  const value = useMemo<ContextValue>(() => ({ locale, setLocale, t: (key) => messages[locale][key] }), [locale]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}
export function useI18n() {
  const value = useContext(LanguageContext);
  if (!value) throw new Error("useI18n must be used within LanguageProvider");
  return value;
}
