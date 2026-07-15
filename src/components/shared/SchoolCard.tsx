import { Link } from "react-router-dom";
import { MapPin, Layers, Wallet } from "lucide-react";
import type { School } from "@/data/types";
import { GradientAvatar } from "@/components/ui/GradientAvatar";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { SaveButton } from "./SaveButton";
import { aed } from "@/lib/utils";

const khdaTone = (k: School["khda"]) =>
  k === "Outstanding" ? "brand" : k === "Very Good" ? "gold" : "neutral";

export function SchoolCard({ s }: { s: School }) {
  return (
    <Link
      to={`/schools/${s.slug}`}
      className="group flex flex-col rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
    >
      <div className="flex items-start gap-3">
        <GradientAvatar name={s.name} gradient={s.gradient} size="lg" />
        <div className="min-w-0 flex-1">
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-[1.02rem] font-bold leading-snug text-ink transition-colors group-hover:text-brand-700">
              {s.name}
            </h3>
            <SaveButton id={s.id} className="shrink-0" />
          </div>
          <div className="mt-1 flex items-center gap-1 text-sm text-ink-muted">
            <MapPin size={14} /> {s.city}, {s.emirate}
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <Badge tone="outline">{s.curriculum}</Badge>
        <Badge tone={khdaTone(s.khda)}>{s.khda}</Badge>
      </div>

      <div className="mt-3">
        <Rating value={s.rating} reviews={s.reviews} />
      </div>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-sand-100 pt-4 text-sm">
        <div>
          <div className="flex items-center gap-1 text-xs text-ink-muted">
            <Layers size={14} /> Grades
          </div>
          <div className="mt-0.5 font-semibold text-ink">{s.grades}</div>
        </div>
        <div>
          <div className="flex items-center gap-1 text-xs text-ink-muted">
            <Wallet size={14} /> Fees from
          </div>
          <div className="mt-0.5 font-semibold text-ink">{aed(s.feesFrom)}</div>
        </div>
      </div>
    </Link>
  );
}
