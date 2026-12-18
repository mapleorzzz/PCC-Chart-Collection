import { NextResponse } from "next/server";

const base = "https://raw.githubusercontent.com/mapleorzzz/PCC-Chart-Collection/main/src/data/";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    // GitHub raw CDN may briefly serve an older JSON response after a commit.
    // A per-request query string prevents stale CDN cache from hiding newly published charts.
    const cacheBust = Date.now();
    const load = (file: string) => fetch(`${base}${file}?v=${cacheBust}`, { cache: "no-store" });
    const [chartsRes, projectsRes, jacketOrderRes, chartOrderRes, bossAppearanceRes] = await Promise.all([
      load("charts.json"),
      load("projects.json"),
      load("jacket-order.json"),
      load("chart-order.json"),
      load("boss-appearance.json")
    ]);
    if (!chartsRes.ok || !projectsRes.ok || !jacketOrderRes.ok || !chartOrderRes.ok || !bossAppearanceRes.ok) {
      return NextResponse.json({ error: "データを取得できませんでした。" }, { status: 502 });
    }
    const [charts, projects, jacketOrder, chartOrder, bossAppearance] = await Promise.all([chartsRes.json(), projectsRes.json(), jacketOrderRes.json(), chartOrderRes.json(), bossAppearanceRes.json()]);
    const publicCharts = charts.map(({ charterSearch: _privateSearch, ...chart }: Record<string, unknown>) => chart);
    return NextResponse.json({ charts: publicCharts, projects, jacketOrder, chartOrder, bossAppearance }, {
      headers: { "Cache-Control": "no-store, max-age=0" }
    });
  } catch {
    return NextResponse.json({ error: "データを取得できませんでした。" }, { status: 500 });
  }
}
