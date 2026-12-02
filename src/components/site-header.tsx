"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { useI18n, type Locale } from "@/lib/i18n";

const locales: { value: Locale; label: string }[] = [
  { value: "ja", label: "日本語" }, { value: "en", label: "English" },
  { value: "zh-CN", label: "简体中文" }, { value: "zh-TW", label: "繁體中文" },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const { locale, setLocale, t } = useI18n();
  const links = [
    { href: "/", label: t("home") }, { href: "/charts", label: t("charts") },
    { href: "/projects", label: t("projects") }, { href: "/about", label: t("about") },
  ];
  const languageSelect = (
    <select aria-label={t("language")} value={locale} onChange={(event) => setLocale(event.target.value as Locale)}
      className="min-h-10 border border-line bg-[#0b1020] px-2 text-xs text-neutral-300 outline-none transition hover:border-white">
      {locales.map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}
    </select>
  );
  return (
    <header className="border-b border-line">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-5 sm:py-5">
        <Link href="/" aria-label="PCC Chart Collection" className="group flex shrink-0 items-center">
          <img src="/pcc-header-logo.webp" alt="PHIRA CHARTER CHAMPIONSHIP" className="h-14 w-14 object-contain mix-blend-screen sm:h-16 sm:w-16" />
        </Link>
        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => <Link key={link.href} href={link.href} className="text-xs tracking-wider text-neutral-400 transition hover:text-white">{link.label}</Link>)}
          <a href="https://wikiwiki.jp/phigros-fnmd/" target="_blank" rel="noopener noreferrer" className="text-xs tracking-wider text-neutral-400 transition hover:text-white">{t("wiki")}</a>
          <a href="https://discord.com/invite/qVNzHuZ26T" target="_blank" rel="noopener noreferrer" className="text-xs tracking-wider text-neutral-400 transition hover:text-white">{t("discord")}</a>
          {languageSelect}
        </nav>
        <button className="flex min-h-11 min-w-11 items-center justify-center text-white md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle navigation">
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {open && <nav className="grid gap-1 border-t border-line px-4 py-3 sm:px-5 md:hidden">
        {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className="flex min-h-11 items-center text-sm text-neutral-300">{link.label}</Link>)}
        <a href="https://wikiwiki.jp/phigros-fnmd/" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex min-h-11 items-center text-sm text-neutral-300">{t("wiki")}</a>
        <a href="https://discord.com/invite/qVNzHuZ26T" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="flex min-h-11 items-center text-sm text-neutral-300">{t("discord")}</a>
        <div className="flex min-h-11 items-center">{languageSelect}</div>
      </nav>}
    </header>
  );
}
