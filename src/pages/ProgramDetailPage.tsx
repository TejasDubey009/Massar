import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarClock,
  CalendarDays,
  Check,
  Flag,
  MapPin,
  Sparkles,
  Tag,
  Target,
  Trophy,
  Users,
} from "lucide-react";
import { programs } from "@/data/programs";
import type { ProgramType } from "@/data/types";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { SaveButton } from "@/components/shared/SaveButton";
import { ProgramCard, LevelChips, levelLabel } from "@/components/shared/ProgramCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { daysUntil, deadlineLabel, formatDate } from "@/lib/utils";

const typeGradient: Record<ProgramType, [string, string]> = {
  Hackathon: ["#0b8770", "#0a6c5b"],
  Competition: ["#c47313", "#8a4f10"],
  "Summer Program": ["#0e7490", "#0b5c6f"],
  Scholarship: ["#7b2ff7", "#5a1fb0"],
  Bootcamp: ["#1a6fa5", "#0d4c78"],
  Internship: ["#0d5c63", "#1a8a8f"],
  Olympiad: ["#a8324a", "#7a1f2b"],
  Fellowship: ["#3730a3", "#4f46e5"],
};

export default function ProgramDetailPage() {
  const { slug } = useParams();
  const p = programs.find((x) => x.slug === slug);

  if (!p) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">Program not found</h1>
        <Button to="/programs" className="mt-4">
          Back to programs
        </Button>
      </div>
    );
  }

  const g = typeGradient[p.type];
  const dl = deadlineLabel(p.deadline);
  const open = daysUntil(p.deadline) >= 0;
  const related = programs
    .filter((x) => x.id !== p.id && (x.type === p.type || x.levels.some((l) => p.levels.includes(l))))
    .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline))
    .slice(0, 3);

  const costLabel = p.cost === 0 ? (p.funded ? "Free · Travel/stay funded" : "Free to enter") : `From AED ${p.cost.toLocaleString()}`;

  return (
    <div>
      <div className="relative h-44" style={{ backgroundImage: `linear-gradient(120deg, ${g[0]}, ${g[1]})` }}>
        <div className="container-page relative flex h-full items-start pt-5">
          <Link
            to="/programs"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-medium text-ink shadow-soft backdrop-blur transition hover:bg-white"
          >
            <ArrowLeft size={16} /> All programs
          </Link>
        </div>
      </div>

      <div className="container-page">
        <div className="-mt-14 rounded-2xl border border-sand-200 bg-white p-6 shadow-lift">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge tone="gold">{p.type}</Badge>
                <Badge tone="outline">{p.format}</Badge>
                <Badge tone="neutral">{p.region}</Badge>
                {p.cost === 0 && <Badge tone="brand">Free{p.funded ? " · Funded" : ""}</Badge>}
              </div>
              <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {p.title}
              </h1>
              <p className="mt-1 text-ink-muted">by {p.organizer}</p>
              <div className="mt-2 inline-flex items-center gap-1.5 text-ink-muted">
                <MapPin size={15} /> {p.location}
              </div>
            </div>
            <SaveButton id={p.id} className="h-11 w-11" />
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-sand-100 pt-5">
            <div className="flex items-center gap-2">
              <span className="text-sm font-semibold text-ink">Eligible:</span>
              <LevelChips levels={p.levels} />
            </div>
            <span className="hidden text-sand-300 sm:inline">·</span>
            <span className="text-sm text-ink-muted">{p.gradeRange}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-8">
            <section>
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-ink">
                <Sparkles size={18} className="text-brand-600" /> About this opportunity
              </h2>
              <ul className="space-y-3">
                {p.highlights.map((h) => (
                  <li key={h} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600">
                      <Check size={14} />
                    </span>
                    <span className="text-ink-soft">{h}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-ink">
                <Target size={18} className="text-brand-600" /> Focus areas
              </h2>
              <div className="flex flex-wrap gap-2">
                {p.fields.map((f) => (
                  <span key={f} className="rounded-full bg-sand-100 px-3.5 py-1.5 text-sm font-medium text-ink-soft">
                    {f}
                  </span>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-brand-100 bg-brand-50/60 p-5">
              <h2 className="mb-3 flex items-center gap-2 text-lg font-bold text-ink">
                <Users size={18} className="text-brand-600" /> Who can apply
              </h2>
              <p className="text-ink-soft">
                Open to <span className="font-semibold text-ink">{p.levels.map((l) => levelLabel[l]).join(" and ")}</span>{" "}
                students ({p.gradeRange}). {p.cost === 0 ? "There's no entry fee" : "An entry fee applies"}
                {p.funded ? ", and selected participants have travel and accommodation covered." : "."}
              </p>
            </section>
          </div>

          <aside className="space-y-5 lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-ink">Key dates</h3>
                <Badge tone={open ? dl.tone : "closed"}>{open ? dl.text : "Closed"}</Badge>
              </div>
              <div className="mt-4 space-y-3">
                <DateRow icon={<CalendarClock size={15} />} label="Application deadline" value={formatDate(p.deadline)} highlight />
                <DateRow icon={<Flag size={15} />} label="Starts" value={formatDate(p.starts)} />
                {p.ends && <DateRow icon={<CalendarDays size={15} />} label="Ends" value={formatDate(p.ends)} />}
                <div className="flex items-center justify-between border-t border-sand-100 pt-3">
                  <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                    <Tag size={15} /> Cost
                  </span>
                  <span className="text-right text-sm font-semibold text-ink">{costLabel}</span>
                </div>
                {p.prize && (
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
                      <Trophy size={15} /> Prize
                    </span>
                    <span className="text-right text-sm font-semibold text-gold-700">{p.prize}</span>
                  </div>
                )}
              </div>
              <Button className="mt-5 w-full" disabled={!open}>
                {open ? "How to apply" : "Applications closed"}
              </Button>
              <p className="mt-2 text-center text-xs text-ink-muted">
                Applications are handled on the organizer's official site.
              </p>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Related" title="Similar opportunities" to="/programs" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <ProgramCard key={r.id} p={r} />
              ))}
            </div>
          </div>
        )}
        <div className="h-10" />
      </div>
    </div>
  );
}

function DateRow({
  icon,
  label,
  value,
  highlight,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="inline-flex items-center gap-1.5 text-sm text-ink-muted">
        <span className="text-brand-600">{icon}</span>
        {label}
      </span>
      <span className={`text-sm font-semibold ${highlight ? "text-ink" : "text-ink-soft"}`}>{value}</span>
    </div>
  );
}
