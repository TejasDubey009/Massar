import { Link } from "react-router-dom";
import { CalendarClock, MapPin, Sparkles, Trophy } from "lucide-react";
import type { Program, Level } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { SaveButton } from "./SaveButton";
import { deadlineLabel, formatDate } from "@/lib/utils";

export const levelLabel: Record<Level, string> = {
  middle: "Middle School",
  high: "High School",
  undergrad: "Undergraduate",
  postgrad: "Postgraduate",
};

export const levelColors: Record<Level, string> = {
  middle: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  undergrad: "bg-emerald-100 text-emerald-700",
  postgrad: "bg-purple-100 text-purple-700",
};

export function LevelChips({ levels }: { levels: Level[] }) {
  return (
    <div className="flex flex-wrap gap-1">
      {levels.map((l) => (
        <span
          key={l}
          className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-700"
        >
          {levelLabel[l]}
        </span>
      ))}
    </div>
  );
}

export function ProgramCard({ p }: { p: Program }) {
  const dl = deadlineLabel(p.deadline);
  const costLabel = p.cost === 0 ? (p.funded ? "Free · Funded" : "Free") : `From AED ${p.cost.toLocaleString()}`;

  return (
    <Link
      to={`/programs/${p.slug}`}
      className="group flex flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge tone="gold">{p.type}</Badge>
          <Badge tone="outline">{p.format}</Badge>
        </div>
        <SaveButton id={p.id} className="shrink-0" />
      </div>

      <h3 className="mt-3 text-[1.05rem] font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">
        {p.title}
      </h3>
      <p className="mt-1 text-sm text-ink-muted">{p.organizer}</p>

      <div className="mt-3 flex items-center gap-1.5 text-sm text-ink-muted">
        <MapPin size={14} className="shrink-0" /> {p.location}
      </div>

      <div className="mt-3">
        <LevelChips levels={p.levels} />
      </div>

      {p.prize && (
        <div className="mt-3 flex items-center gap-1.5 text-sm font-medium text-gold-700">
          <Trophy size={15} className="shrink-0" /> {p.prize}
        </div>
      )}

      <div className="mt-4 flex items-center justify-between border-t border-sand-100 pt-4">
        <div className="flex items-center gap-1.5 text-sm">
          <CalendarClock size={15} className="text-ink-muted" />
          <Badge tone={dl.tone}>{dl.text}</Badge>
        </div>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-ink">
          {p.cost === 0 && <Sparkles size={14} className="text-brand-600" />}
          {costLabel}
        </span>
      </div>
      <p className="mt-2 text-xs text-ink-muted">Deadline {formatDate(p.deadline)}</p>
    </Link>
  );
}
