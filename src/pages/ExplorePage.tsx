import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Lightbulb } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { Chip } from "@/components/shared/FilterGroup";
import { Badge } from "@/components/ui/Badge";
import { SaveButton } from "@/components/shared/SaveButton";
import { exploreItems, exploreCategories } from "@/data/explore";
import { levelLabel } from "@/components/shared/ProgramCard";
import type { ExploreItem, Level } from "@/data/types";

const levelOptions: { key: Level | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "middle", label: "Middle School" },
  { key: "high", label: "High School" },
];

const effortTone: Record<ExploreItem["effort"], "brand" | "soon" | "urgent"> = {
  Low: "brand",
  Medium: "soon",
  High: "urgent",
};

export default function ExplorePage() {
  const [params] = useSearchParams();
  const [level, setLevel] = useState<Level | "all">((params.get("level") as Level) ?? "all");
  const [category, setCategory] = useState<(typeof exploreCategories)[number] | "all">("all");

  const results = useMemo(
    () =>
      exploreItems.filter((e) => {
        if (level !== "all" && !e.levels.includes(level)) return false;
        if (category !== "all" && e.category !== category) return false;
        return true;
      }),
    [level, category]
  );

  return (
    <div>
      <PageHero
        eyebrow="Explore"
        title="Make the most of middle & high school"
        subtitle="Beyond grades: the clubs, competitions, certifications and projects that build a standout profile — and simply make school more fun."
      />

      <div className="container-page py-8">
        <div className="mb-4">
          <div className="mb-2 text-sm font-bold text-ink">Your stage</div>
          <div className="flex flex-wrap gap-2">
            {levelOptions.map((l) => (
              <Chip key={l.key} active={level === l.key} onClick={() => setLevel(l.key)} label={l.label} />
            ))}
          </div>
        </div>

        <div className="mb-6">
          <div className="mb-2 text-sm font-bold text-ink">Category</div>
          <div className="flex flex-wrap gap-2">
            <Chip active={category === "all"} onClick={() => setCategory("all")} label="All" />
            {exploreCategories.map((c) => (
              <Chip key={c} active={category === c} onClick={() => setCategory(c)} label={c} />
            ))}
          </div>
        </div>

        <p className="mb-4 text-sm text-ink-muted">
          <span className="font-bold text-ink">{results.length}</span> idea{results.length === 1 ? "" : "s"}
        </p>

        <div className="grid gap-5 md:grid-cols-2">
          {results.map((e) => (
            <article
              key={e.id}
              className="flex flex-col rounded-2xl border border-sand-200 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <Badge tone="brand">{e.category}</Badge>
                  <Badge tone={effortTone[e.effort]}>{e.effort} effort</Badge>
                  {e.levels.map((l) => (
                    <Badge key={l} tone="neutral">
                      {levelLabel[l]}
                    </Badge>
                  ))}
                </div>
                <SaveButton id={e.id} className="shrink-0" />
              </div>

              <h3 className="mt-3 text-lg font-bold text-ink">{e.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{e.summary}</p>

              <div className="mt-3 flex gap-2 rounded-xl bg-brand-50 p-3">
                <Lightbulb size={16} className="mt-0.5 shrink-0 text-brand-600" />
                <p className="text-sm text-brand-800">
                  <span className="font-semibold">Why it matters: </span>
                  {e.why}
                </p>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 text-xs font-bold uppercase tracking-wide text-ink-muted">
                  Ways to start
                </div>
                <ul className="space-y-1">
                  {e.examples.map((ex) => (
                    <li key={ex} className="flex items-center gap-2 text-sm text-ink-soft">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-400" />
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
