"use client";

import { useI18n } from "@/lib/i18n";

export default function AboutPage() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-3xl px-5 py-20">
      <p className="text-[10px] tracking-[0.3em] text-neutral-600">INFORMATION</p>
      <h1 className="mt-3 text-4xl font-light">About</h1>
      <div className="mt-10 space-y-6 text-sm leading-8 text-neutral-400">
        <p>{t("aboutIntro")}</p>
        <p>{t("aboutUnofficial")}</p>
        <p>{t("aboutRights")}</p>
      </div>
    </div>
  );
}
