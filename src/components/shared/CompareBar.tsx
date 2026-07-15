import { useNavigate } from "react-router-dom";
import { GitCompareArrows, X } from "lucide-react";
import { universities } from "@/data/universities";
import { useCompare } from "@/context/CompareContext";
import { GradientAvatar } from "@/components/ui/GradientAvatar";
import { COMPARE_MAX } from "@/context/CompareContext";

export function CompareBar() {
  const compare = useCompare();
  const navigate = useNavigate();
  if (compare.ids.length === 0) return null;

  const items = compare.ids
    .map((id) => universities.find((u) => u.id === id))
    .filter(Boolean) as typeof universities;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4">
      <div className="pointer-events-auto flex w-full max-w-3xl items-center gap-3 rounded-2xl border border-sand-200 bg-white/95 p-3 pl-4 shadow-lift backdrop-blur">
        <div className="hidden items-center gap-2 text-sm font-semibold text-ink sm:flex">
          <GitCompareArrows size={18} className="text-brand-600" />
          Compare
        </div>
        <div className="flex flex-1 items-center gap-2 overflow-x-auto no-scrollbar">
          {items.map((u) => (
            <div
              key={u.id}
              className="group relative flex shrink-0 items-center gap-2 rounded-xl border border-sand-200 bg-sand-50 py-1.5 pl-1.5 pr-2.5"
            >
              <GradientAvatar name={u.shortName} gradient={u.gradient} size="sm" />
              <span className="max-w-[110px] truncate text-xs font-medium text-ink">{u.shortName}</span>
              <button
                onClick={() => compare.remove(u.id)}
                className="grid h-5 w-5 place-items-center rounded-full text-ink-muted hover:bg-sand-200 hover:text-ink"
                aria-label={`Remove ${u.shortName}`}
              >
                <X size={13} />
              </button>
            </div>
          ))}
          {Array.from({ length: Math.max(0, 2 - items.length) }).map((_, i) => (
            <div
              key={i}
              className="hidden h-10 w-24 shrink-0 items-center justify-center rounded-xl border border-dashed border-sand-300 text-[11px] text-ink-muted sm:flex"
            >
              Add more
            </div>
          ))}
        </div>
        <button
          onClick={() => compare.clear()}
          className="hidden shrink-0 rounded-full px-3 py-2 text-xs font-medium text-ink-muted hover:bg-sand-100 sm:block"
        >
          Clear
        </button>
        <button
          onClick={() => navigate("/compare")}
          className="shrink-0 rounded-full bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
        >
          Compare {items.length}
          <span className="hidden sm:inline">/{COMPARE_MAX}</span>
        </button>
      </div>
    </div>
  );
}
