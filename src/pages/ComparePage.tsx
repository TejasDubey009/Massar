import { Link } from "react-router-dom";
import { Crown, GitCompareArrows, Plus, X } from "lucide-react";
import { universities } from "@/data/universities";
import type { University } from "@/data/types";
import { GradientAvatar } from "@/components/ui/GradientAvatar";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { useCompare } from "@/context/CompareContext";
import { aed, compact, formatDate } from "@/lib/utils";

type Better = "high" | "low" | null;

interface RowDef {
  label: string;
  render: (u: University) => React.ReactNode;
  metric?: (u: University) => number; // for best-value highlight
  better?: Better;
}

const rows: RowDef[] = [
  {
    label: "Student rating",
    render: (u) => <Rating value={u.rating} reviews={u.reviews} />,
    metric: (u) => u.rating,
    better: "high",
  },
  {
    label: "QS world rank",
    render: (u) => (u.qsRank ? `#${u.qsRank}` : "—"),
    metric: (u) => u.qsRank ?? 100000,
    better: "low",
  },
  { label: "Arab region rank", render: (u) => (u.regionRank ? `#${u.regionRank}` : "—") },
  { label: "Type", render: (u) => <Badge tone="brand">{u.type}</Badge> },
  { label: "Location", render: (u) => `${u.city}, ${u.country}` },
  { label: "Founded", render: (u) => String(u.founded) },
  { label: "Students", render: (u) => compact(u.students), metric: (u) => u.students, better: "high" },
  {
    label: "International students",
    render: (u) => `${u.intlPercent}%`,
    metric: (u) => u.intlPercent,
    better: "high",
  },
  {
    label: "Tuition / year",
    render: (u) => (u.tuitionFrom === 0 ? <Badge tone="brand">Funded</Badge> : aed(u.tuitionFrom)),
    metric: (u) => u.tuitionFrom,
    better: "low",
  },
  {
    label: "Acceptance rate",
    render: (u) => `${u.acceptanceRate}%`,
    metric: (u) => u.acceptanceRate,
    better: "low",
  },
  {
    label: "Employed in 6 months",
    render: (u) => `${u.employmentRate}%`,
    metric: (u) => u.employmentRate,
    better: "high",
  },
  { label: "Campus setting", render: (u) => u.campusSetting },
  { label: "Languages", render: (u) => u.languages.join(", ") },
  { label: "Degree levels", render: (u) => u.degreeLevels.join(", ") },
  {
    label: "Scholarships",
    render: (u) => (u.scholarships ? <Badge tone="brand">Available</Badge> : <Badge tone="neutral">Limited</Badge>),
  },
  { label: "Application deadline", render: (u) => formatDate(u.applicationDeadline) },
  {
    label: "Top fields",
    render: (u) => (
      <div className="flex flex-wrap gap-1">
        {u.topFields.slice(0, 3).map((f) => (
          <span key={f} className="rounded-md bg-sand-100 px-2 py-0.5 text-xs text-ink-soft">
            {f}
          </span>
        ))}
      </div>
    ),
  },
];

export default function ComparePage() {
  const compare = useCompare();
  const items = compare.ids
    .map((id) => universities.find((u) => u.id === id))
    .filter(Boolean) as University[];

  const bestIds = (row: RowDef): Set<string> => {
    if (!row.metric || !row.better || items.length < 2) return new Set();
    const vals = items.map((u) => row.metric!(u));
    const target = row.better === "high" ? Math.max(...vals) : Math.min(...vals);
    return new Set(items.filter((u) => row.metric!(u) === target).map((u) => u.id));
  };

  if (items.length === 0) {
    return (
      <div>
        <div className="mesh-hero border-b border-sand-200">
          <div className="container-page py-12">
            <div className="text-sm font-semibold uppercase tracking-wide text-brand-600">Compare</div>
            <h1 className="mt-2 font-display text-3xl font-extrabold text-ink sm:text-4xl">
              Compare universities side by side
            </h1>
            <p className="mt-2 max-w-2xl text-ink-soft">
              Add up to four universities and see ratings, tuition, selectivity and outcomes lined up — with the
              best value in each row highlighted.
            </p>
          </div>
        </div>
        <div className="container-page py-16">
          <div className="mx-auto max-w-md rounded-2xl border border-dashed border-sand-300 bg-white p-10 text-center">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600">
              <GitCompareArrows size={26} />
            </span>
            <h2 className="mt-4 text-lg font-bold text-ink">Nothing to compare yet</h2>
            <p className="mt-1 text-ink-muted">
              Browse universities and tap “Compare” on any card to build your comparison.
            </p>
            <Button to="/universities" className="mt-5">
              <Plus size={16} /> Add universities
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="border-b border-sand-200 bg-white">
        <div className="container-page flex flex-wrap items-center justify-between gap-3 py-6">
          <div>
            <h1 className="font-display text-2xl font-extrabold text-ink">Comparing {items.length} universities</h1>
            <p className="text-sm text-ink-muted">Best value in each row is highlighted.</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" to="/universities">
              <Plus size={16} /> Add more
            </Button>
            <Button variant="ghost" onClick={() => compare.clear()}>
              Clear all
            </Button>
          </div>
        </div>
      </div>

      <div className="container-page py-8">
        <div className="overflow-x-auto rounded-2xl border border-sand-200 bg-white">
          <table className="w-full border-collapse">
            <thead>
              <tr>
                <th className="sticky left-0 z-10 w-40 border-b border-sand-200 bg-white p-4 text-left align-bottom text-sm font-bold text-ink-muted">
                  {items.length} selected
                </th>
                {items.map((u) => (
                  <th key={u.id} className="min-w-[200px] border-b border-l border-sand-100 p-4 align-top">
                    <div className="flex flex-col items-start gap-2">
                      <div className="flex w-full items-start justify-between">
                        <GradientAvatar name={u.shortName} gradient={u.gradient} size="md" />
                        <button
                          onClick={() => compare.remove(u.id)}
                          className="grid h-7 w-7 place-items-center rounded-full text-ink-muted hover:bg-sand-100 hover:text-ink"
                          aria-label={`Remove ${u.shortName}`}
                        >
                          <X size={16} />
                        </button>
                      </div>
                      <Link to={`/universities/${u.slug}`} className="text-left font-bold leading-tight text-ink hover:text-brand-700">
                        {u.shortName}
                      </Link>
                      <span className="text-xs text-ink-muted">{u.city}, {u.country}</span>
                    </div>
                  </th>
                ))}
                {items.length < 4 && (
                  <th className="min-w-[160px] border-b border-l border-sand-100 p-4 align-middle">
                    <Link
                      to="/universities"
                      className="flex flex-col items-center gap-2 rounded-xl border border-dashed border-sand-300 py-6 text-ink-muted transition hover:border-brand-400 hover:text-brand-700"
                    >
                      <Plus size={20} />
                      <span className="text-xs font-medium">Add university</span>
                    </Link>
                  </th>
                )}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => {
                const best = bestIds(row);
                return (
                  <tr key={row.label} className={i % 2 ? "bg-sand-50/50" : ""}>
                    <td className="sticky left-0 z-10 border-b border-sand-100 bg-inherit p-4 text-sm font-semibold text-ink-soft">
                      {row.label}
                    </td>
                    {items.map((u) => {
                      const isBest = best.has(u.id);
                      return (
                        <td key={u.id} className="border-b border-l border-sand-100 p-4 align-middle text-sm text-ink">
                          <div className="flex items-center gap-1.5">
                            {isBest && <Crown size={14} className="shrink-0 text-gold-500" />}
                            <span className={isBest ? "font-bold text-brand-700" : ""}>{row.render(u)}</span>
                          </div>
                        </td>
                      );
                    })}
                    {items.length < 4 && <td className="border-b border-l border-sand-100" />}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
