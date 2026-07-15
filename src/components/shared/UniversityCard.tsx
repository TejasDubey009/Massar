import { useRef } from "react";
import { Link } from "react-router-dom";
import { GitCompareArrows, GraduationCap, MapPin, Wallet } from "lucide-react";
import type { University } from "@/data/types";
import { GradientAvatar } from "@/components/ui/GradientAvatar";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { SaveButton } from "./SaveButton";
import { useCompare } from "@/context/CompareContext";
import { aed, cn } from "@/lib/utils";

export function UniversityCard({ u }: { u: University }) {
  const compare = useCompare();
  const inCompare = compare.has(u.id);
  const cardRef = useRef<HTMLAnchorElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const { left, top, width, height } = card.getBoundingClientRect();
    const x = (e.clientX - left) / width - 0.5; // -0.5 to 0.5
    const y = (e.clientY - top) / height - 0.5;
    card.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 8}deg) translateY(-2px)`;
    // Parallax the gradient header
    const header = card.querySelector<HTMLDivElement>(".card-header-gradient");
    if (header) {
      header.style.backgroundPosition = `${50 + x * 15}% ${50 + y * 15}%`;
    }
  };

  const handleMouseLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(900px) rotateY(0deg) rotateX(0deg) translateY(0)";
    const header = card.querySelector<HTMLDivElement>(".card-header-gradient");
    if (header) header.style.backgroundPosition = "50% 50%";
  };

  return (
    <Link
      ref={cardRef}
      to={`/universities/${u.slug}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-sand-200 bg-white shadow-card transition-[box-shadow] duration-300 hover:shadow-lift"
      style={{ willChange: "transform", transition: "transform 0.15s ease, box-shadow 0.3s ease" }}
    >
      <div
        className="card-header-gradient relative h-24 transition-[background-position] duration-200"
        style={{
          backgroundImage: `linear-gradient(120deg, ${u.gradient[0]}, ${u.gradient[1]})`,
          backgroundSize: "200% 200%",
          backgroundPosition: "50% 50%",
        }}
      >
        <div className="absolute right-3 top-3 flex gap-1.5">
          <SaveButton id={u.id} />
        </div>
        {u.qsRank && (
          <div className="absolute left-4 top-3">
            <Badge tone="gold" className="bg-white/95 text-gold-700 shadow-soft">
              QS #{u.qsRank} world
            </Badge>
          </div>
        )}
      </div>

      <div className="-mt-8 px-5">
        <GradientAvatar name={u.shortName} gradient={u.gradient} size="lg" className="ring-4 ring-white" />
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <div className="mb-1 flex items-center gap-2">
          <Badge tone="brand">{u.type}</Badge>
          <span className="text-xs font-medium text-ink-muted">{u.region}</span>
        </div>
        <h3 className="text-[1.05rem] font-bold leading-snug text-ink transition-colors group-hover:text-brand-700 line-clamp-2">
          {u.name}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-sm text-ink-muted">
          <MapPin size={14} /> {u.city}, {u.country}
        </div>

        <div className="mt-3">
          <Rating value={u.rating} reviews={u.reviews} />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-sand-100 pt-4 text-sm">
          <Stat icon={<Wallet size={15} />} label="Tuition/yr" value={u.tuitionFrom === 0 ? "Funded" : aed(u.tuitionFrom)} />
          <Stat icon={<GraduationCap size={15} />} label="Acceptance" value={`${u.acceptanceRate}%`} />
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {u.topFields.slice(0, 3).map((f) => (
            <span key={f} className="rounded-full bg-sand-100 px-2.5 py-0.5 text-xs font-medium text-ink-soft">
              {f}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4">
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              compare.toggle(u.id);
            }}
            disabled={!inCompare && compare.full}
            className={cn(
              "flex w-full items-center justify-center gap-2 rounded-full border py-2 text-sm font-semibold transition",
              inCompare
                ? "border-brand-600 bg-brand-600 text-white"
                : "border-sand-300 text-ink-soft hover:border-brand-500 hover:text-brand-700 disabled:opacity-40"
            )}
          >
            <GitCompareArrows size={15} />
            {inCompare ? "Added to compare" : compare.full ? "Compare full (4)" : "Compare"}
          </button>
        </div>
      </div>
    </Link>
  );
}

function Stat({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div>
      <div className="flex items-center gap-1 text-xs text-ink-muted">
        {icon}
        {label}
      </div>
      <div className="mt-0.5 font-bold text-ink">{value}</div>
    </div>
  );
}
