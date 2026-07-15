import { useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { CalendarClock, LayoutGrid, ListChecks, Search, Trophy, X } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { ProgramCard, LevelChips, levelLabel } from "@/components/shared/ProgramCard";
import { Chip, FilterGroup } from "@/components/shared/FilterGroup";
import { Badge } from "@/components/ui/Badge";
import { programs, programTypes } from "@/data/programs";
import type { Level } from "@/data/types";
import { daysUntil, deadlineLabel, formatDate } from "@/lib/utils";

const levelOptions: { key: Level | "all"; label: string }[] = [
  { key: "all", label: "All levels" },
  { key: "middle", label: "Middle School" },
  { key: "high", label: "High School" },
  { key: "undergrad", label: "Undergraduate" },
];

const regions = ["UAE", "Middle East", "Global"] as const;

export default function ProgramsPage() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [level, setLevel] = useState<Level | "all">((params.get("level") as Level) ?? "all");
  const [type, setType] = useState<(typeof programTypes)[number] | "all">(
    (params.get("type") as (typeof programTypes)[number]) ?? "all"
  );
  const [region, setRegion] = useState<(typeof regions)[number] | "all">("all");
  const [freeOnly, setFreeOnly] = useState(false);
  const [view, setView] = useState<"grid" | "timeline">("grid");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return programs
      .filter((p) => {
        if (level !== "all" && !p.levels.includes(level)) return false;
        if (type !== "all" && p.type !== type) return false;
        if (region !== "all" && p.region !== region) return false;
        if (freeOnly && p.cost !== 0) return false;
        if (term) {
          const hay = `${p.title} ${p.organizer} ${p.fields.join(" ")} ${p.type} ${p.location}`.toLowerCase();
          if (!hay.includes(term)) return false;
        }
        return true;
      })
      .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline));
  }, [q, level, type, region, freeOnly]);

  const openCount = results.filter((p) => daysUntil(p.deadline) >= 0).length;
  const reset = () => {
    setLevel("all");
    setType("all");
    setRegion("all");
    setFreeOnly(false);
    setQ("");
  };

  return (
    <div>
      <PageHero
        eyebrow="Programs & Hackathons"
        title="Opportunities matched to your level"
        subtitle="Hackathons, competitions, olympiads, summer programs and scholarships — filtered by whether you're in middle school, high school or university, with every deadline in one timeline."
      />

      <div className="container-page py-8">
        {/* Eligibility level — prominent */}
        <div className="mb-5">
          <div className="mb-2 text-sm font-bold text-ink">I am in…</div>
          <div className="flex flex-wrap gap-2">
            {levelOptions.map((l) => (
              <Chip key={l.key} active={level === l.key} onClick={() => setLevel(l.key)} label={l.label} />
            ))}
          </div>
        </div>

        {/* Search + view toggle */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-12 flex-1 items-center gap-2 rounded-full border border-sand-200 bg-white px-4 focus-within:border-brand-500">
            <Search size={18} className="text-ink-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search hackathons, olympiads, scholarships…"
              className="w-full bg-transparent outline-none placeholder:text-ink-muted"
            />
            {q && (
              <button onClick={() => setQ("")} className="text-ink-muted hover:text-ink">
                <X size={17} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-1 rounded-full border border-sand-200 bg-white p-1">
            <ViewBtn active={view === "grid"} onClick={() => setView("grid")} icon={<LayoutGrid size={16} />} label="Grid" />
            <ViewBtn
              active={view === "timeline"}
              onClick={() => setView("timeline")}
              icon={<ListChecks size={16} />}
              label="Timeline"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 grid gap-4 rounded-2xl border border-sand-200 bg-white p-5 md:grid-cols-2">
          <FilterGroup label="Type" options={programTypes} value={type} onChange={setType} />
          <div className="grid gap-4 sm:grid-cols-2">
            <FilterGroup label="Region" options={regions} value={region} onChange={setRegion} />
            <div>
              <div className="mb-1.5 text-xs font-bold uppercase tracking-wide text-ink-muted">Cost</div>
              <Chip active={freeOnly} onClick={() => setFreeOnly((v) => !v)} label="Free only" />
            </div>
          </div>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-ink-muted">
            <span className="font-bold text-ink">{results.length}</span> result{results.length === 1 ? "" : "s"}
            {level !== "all" && <> for {levelLabel[level]}</>} · <span className="text-brand-700">{openCount} open now</span>
          </p>
          {(level !== "all" || type !== "all" || region !== "all" || freeOnly) && (
            <button onClick={reset} className="text-sm font-medium text-ink-muted hover:text-brand-700">
              Clear filters
            </button>
          )}
        </div>

        {results.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-sand-300 bg-white py-16 text-center">
            <div className="text-4xl">🗓️</div>
            <h3 className="mt-3 text-lg font-bold text-ink">Nothing matches yet</h3>
            <button
              onClick={reset}
              className="mt-4 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Clear filters
            </button>
          </div>
        ) : view === "grid" ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((p) => (
              <ProgramCard key={p.id} p={p} />
            ))}
          </div>
        ) : (
          <Timeline items={results} />
        )}
      </div>
    </div>
  );
}

function ViewBtn({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition ${
        active ? "bg-brand-600 text-white" : "text-ink-soft hover:bg-sand-100"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}

function Timeline({ items }: { items: typeof programs }) {
  const groups = useMemo(() => {
    const map = new Map<string, typeof programs>();
    for (const p of items) {
      const d = new Date(p.deadline);
      const key = d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
      if (!map.has(key)) map.set(key, []);
      map.get(key)!.push(p);
    }
    return [...map.entries()];
  }, [items]);

  return (
    <div className="space-y-8">
      {groups.map(([month, list]) => (
        <div key={month}>
          <div className="mb-3 flex items-center gap-3">
            <h3 className="font-display text-lg font-bold text-ink">{month}</h3>
            <span className="h-px flex-1 bg-sand-200" />
            <span className="text-sm text-ink-muted">{list.length} deadline{list.length === 1 ? "" : "s"}</span>
          </div>
          <div className="relative ml-2 space-y-3 border-l-2 border-sand-200 pl-6">
            {list.map((p) => {
              const dl = deadlineLabel(p.deadline);
              return (
                <Link
                  key={p.id}
                  to={`/programs/${p.slug}`}
                  className="group relative block rounded-2xl border border-sand-200 bg-white p-4 shadow-card transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-lift"
                >
                  <span className="absolute -left-[1.9rem] top-5 grid h-4 w-4 place-items-center rounded-full border-2 border-white bg-brand-600 ring-2 ring-brand-100" />
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="mb-1 flex flex-wrap items-center gap-1.5">
                        <Badge tone="gold">{p.type}</Badge>
                        <Badge tone="outline">{p.format}</Badge>
                        {p.cost === 0 && <Badge tone="brand">Free{p.funded ? " · Funded" : ""}</Badge>}
                      </div>
                      <h4 className="font-bold text-ink group-hover:text-brand-700">{p.title}</h4>
                      <p className="text-sm text-ink-muted">
                        {p.organizer} · {p.location}
                      </p>
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        <LevelChips levels={p.levels} />
                        {p.prize && (
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-gold-700">
                            <Trophy size={13} /> {p.prize}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="flex items-center justify-end gap-1 text-xs text-ink-muted">
                        <CalendarClock size={13} /> {formatDate(p.deadline)}
                      </div>
                      <div className="mt-1">
                        <Badge tone={dl.tone}>{dl.text}</Badge>
                      </div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
