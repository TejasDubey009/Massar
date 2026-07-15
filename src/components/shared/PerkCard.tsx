import { BadgeCheck, Tag } from "lucide-react";
import type { Perk } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { SaveButton } from "./SaveButton";

export function PerkCard({ p }: { p: Perk }) {
  return (
    <div className="group flex flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
      <div className="flex items-start gap-3">
        <span
          className="grid h-12 w-12 shrink-0 place-items-center rounded-xl text-sm font-extrabold text-white"
          style={{ backgroundImage: `linear-gradient(135deg, ${p.gradient[0]}, ${p.gradient[1]})` }}
        >
          {p.brand.slice(0, 2)}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-bold leading-tight text-ink">{p.name}</h3>
              <p className="text-sm text-ink-muted">{p.brand}</p>
            </div>
            <SaveButton id={p.id} className="shrink-0" />
          </div>
        </div>
      </div>

      <div className="mt-3 inline-flex w-fit items-center gap-1.5 rounded-lg bg-brand-50 px-3 py-1.5 text-sm font-bold text-brand-700">
        <Tag size={15} /> {p.offer}
      </div>

      <p className="mt-3 text-sm leading-relaxed text-ink-soft">{p.description}</p>

      <div className="mt-4 border-t border-sand-100 pt-3">
        <div className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-ink-muted">
          How to verify
        </div>
        <div className="flex flex-wrap gap-1.5">
          {p.requires.map((r) => (
            <span
              key={r}
              className="inline-flex items-center gap-1 rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-ink-soft"
            >
              <BadgeCheck size={13} className="text-brand-600" /> {r}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-3">
        <Badge tone={p.region === "UAE" ? "gold" : "neutral"}>
          {p.region === "UAE" ? "🇦🇪 UAE" : "🌍 Global"}
        </Badge>
      </div>
    </div>
  );
}
