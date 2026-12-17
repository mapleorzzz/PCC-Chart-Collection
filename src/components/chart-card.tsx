import Link from "next/link";
import { formatLevel, getOrderedJacketImages, type Chart, type JacketOrder } from "@/lib/data";
import { JacketCarousel } from "@/components/jacket-carousel";

const difficultyStyles: Record<string, string> = {
  EZ: "border-[#65c98a]/60 bg-[#65c98a]/10 text-[#8de0aa]",
  HD: "border-[#62a9ff]/60 bg-[#62a9ff]/10 text-[#8fc4ff]",
  IN: "border-[#ff6868]/60 bg-[#ff6868]/10 text-[#ff9292]",
  AT: "border-[#c18aff]/60 bg-[#c18aff]/10 text-[#d5adff]",
  FM: "border-[#ffb84d]/60 bg-[#ffb84d]/10 text-[#ffd08a]",
  AF: "border-[#f06bd5]/60 bg-[#f06bd5]/10 text-[#ff9de8]",
  SP: "border-[#a78bfa]/70 bg-[linear-gradient(90deg,#7f252d_0%,#80551c_20%,#536b22_40%,#155b60_60%,#21447c_80%,#542b70_100%)] text-white shadow-[inset_0_0_0_1px_rgba(255,255,255,0.08)]",
  Other: "border-neutral-600 bg-neutral-700/20 text-neutral-300",
};

export function ChartCard({ chart, group = [chart], jacketOrder = {} }: { chart: Chart; group?: Chart[]; jacketOrder?: JacketOrder }) {
  const jacketImages = getOrderedJacketImages(group, jacketOrder);
  return (
    <Link href={`/charts/${chart.id}`} className="group block">
      <div className="aspect-square overflow-hidden border border-line bg-[#171717]">
        <JacketCarousel images={jacketImages} alt={chart.title} />
      </div>
      <div className="flex items-start justify-between gap-3 pt-3">
        <div className="min-w-0">
          <h3 className="truncate text-sm font-medium text-neutral-100 group-hover:text-white">{chart.title}</h3>
          <p className="mt-1 truncate text-xs text-muted">{chart.artist}</p>
        </div>
        <span className="flex max-w-[48%] shrink-0 flex-wrap justify-end gap-1">
          {group.map((item) => (
            <span key={item.id} className={`border px-2 py-1 text-[10px] tracking-wider ${difficultyStyles[item.difficulty] ?? difficultyStyles.Other}`}>
              {item.difficulty} {formatLevel(item.level)}
            </span>
          ))}
        </span>
      </div>
    </Link>
  );
}
