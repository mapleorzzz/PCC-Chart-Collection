"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ChartCard } from "@/components/chart-card";
import { groupCharts } from "@/lib/data";
import { usePublicData } from "@/lib/use-public-data";
import { useI18n } from "@/lib/i18n";

export default function ProjectDetailPage() {
  const { t } = useI18n();
  const { id } = useParams<{ id: string }>();
  const { charts, projects, loading, error } = usePublicData();
  const project = projects.find((item) => item.id === id);

  if (loading) return <div className="mx-auto max-w-7xl px-5 py-24 text-center text-xs text-neutral-600">{t("loading")}</div>;
  if (error) return <div className="mx-auto max-w-7xl px-5 py-24 text-center text-sm text-neutral-500">{t("loadError")}</div>;
  if (!project) return <div className="mx-auto max-w-7xl px-5 py-24 text-center"><p className="text-sm text-neutral-500">{t("noProjectFound")}</p><Link href="/projects" className="mt-5 inline-block text-xs text-neutral-400 hover:text-white">← {t("projects")}</Link></div>;

  const relatedCharts = groupCharts(charts.filter((chart) => chart.projectIds.includes(project.id)));
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-5 sm:py-16">
      <Link href="/projects" className="text-xs text-neutral-500 hover:text-white">← {t("projects")}</Link>
      <section className="mt-8 border-b border-line pb-12">
        {project.cover && <div className="mb-8 aspect-[21/9] overflow-hidden border border-line bg-[#171717]"><img src={project.cover} alt="" className="h-full w-full object-cover" /></div>}
        <p className="text-[10px] tracking-[0.3em] text-neutral-600">PROJECT / {project.year}</p><h1 className="mt-4 break-words text-3xl font-light sm:text-5xl">{project.name}</h1>
        <p className="mt-6 max-w-3xl whitespace-pre-wrap text-sm leading-7 text-neutral-400">{project.description}</p>
        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4 text-xs text-neutral-500">{project.organizer && <span>{t("organizer")}: {project.organizer}</span>}{(project.startDate || project.endDate) && <span>{t("period")}: {project.startDate || "TBA"} — {project.endDate || "TBA"}</span>}</div>
      </section>
      <section className="py-12">
        <div className="mb-8 flex items-end justify-between"><div><p className="text-[10px] tracking-[0.3em] text-neutral-600">{t("participatingCharts")}</p><h2 className="mt-2 text-2xl font-light">{t("participatingCharts")}</h2></div><span className="text-xs text-neutral-600">{relatedCharts.reduce((sum, group) => sum + group.charts.length, 0)} {t("chartCount")} · {relatedCharts.length} {t("songs")}</span></div>
        {relatedCharts.length ? <div className="grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-4 sm:gap-x-6">{relatedCharts.map((group) => <ChartCard key={group.chart.id} chart={group.chart} group={group.charts} />)}</div> : <div className="border border-dashed border-line px-6 py-16 text-center text-sm text-neutral-600">{t("noProjectCharts")}</div>}
      </section>
    </div>
  );
}
