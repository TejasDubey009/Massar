import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { UniversityCard } from "@/components/shared/UniversityCard";
import { FilterGroup } from "@/components/shared/FilterGroup";
import { universities, uniRegions, uniTypes, uniFields } from "@/data/universities";
import type { University } from "@/data/types";

type Sort = "rating" | "qs" | "tuition-low" | "selective";

const sortLabels: Record<Sort, string> = {
  rating: "Top rated",
  qs: "QS world rank",
  "tuition-low": "Lowest tuition",
  selective: "Most selective",
};

export default function UniversitiesPage() {
  const [params, setParams] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [region, setRegion] = useState<(typeof uniRegions)[number] | "all">(
    (params.get("region") as (typeof uniRegions)[number]) ?? "all"
  );
  const [type, setType] = useState<(typeof uniTypes)[number] | "all">("all");
  const [field, setField] = useState<(typeof uniFields)[number] | "all">("all");
  const [level, setLevel] = useState<"Undergraduate" | "Postgraduate" | "all">("all");
  const [sort, setSort] = useState<Sort>("rating");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = universities.filter((u) => {
      if (region !== "all" && u.region !== region && u.country !== region) return false;
      if (type !== "all" && u.type !== type) return false;
      if (field !== "all" && !u.topFields.some((f) => f.toLowerCase().includes(field.toLowerCase())))
        return false;
      if (term) {
        const hay = `${u.name} ${u.shortName} ${u.city} ${u.country} ${u.topFields.join(" ")} ${u.tags.join(
          " "
        )} ${u.bestFor.join(" ")}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      if (level !== "all") {
        const isUndergrad = u.degreeLevels.includes("Bachelor's");
        const isPostgrad = u.degreeLevels.includes("Master's") || u.degreeLevels.includes("PhD");
        if (level === "Undergraduate" && !isUndergrad) return false;
        if (level === "Postgraduate" && !isPostgrad) return false;
      }
      return true;
    });

    const rank = (u: University) => u.qsRank ?? 9999;
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "qs":
          return rank(a) - rank(b);
        case "tuition-low":
          return a.tuitionFrom - b.tuitionFrom;
        case "selective":
          return a.acceptanceRate - b.acceptanceRate;
        default:
          return b.rating - a.rating;
      }
    });
    return list;
  }, [q, region, type, field, sort]);

  const activeFilters = [region !== "all", type !== "all", field !== "all", level !== "all"].filter(Boolean).length;

  const reset = () => {
    setRegion("all");
    setType("all");
    setField("all");
    setLevel("all");
    setQ("");
    setParams({});
  };

  return (
    <div>
      <PageHero
        eyebrow="Universities"
        title="Compare universities worldwide"
        subtitle="From the UAE and the wider Middle East to top global institutions — filter by region, type and field, then compare up to four side by side."
      />

      <div className="container-page py-8">
        {/* Search + sort */}
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-12 flex-1 items-center gap-2 rounded-full border border-sand-200 bg-white px-4 focus-within:border-brand-500">
            <Search size={18} className="text-ink-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, city, field or focus…"
              className="w-full bg-transparent outline-none placeholder:text-ink-muted"
            />
            {q && (
              <button onClick={() => setQ("")} className="text-ink-muted hover:text-ink">
                <X size={17} />
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <label className="hidden text-sm text-ink-muted sm:block">Sort</label>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-12 rounded-full border border-sand-200 bg-white px-4 pr-8 text-sm font-medium text-ink outline-none focus:border-brand-500"
            >
              {(Object.keys(sortLabels) as Sort[]).map((s) => (
                <option key={s} value={s}>
                  {sortLabels[s]}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Filters */}
        <div className="mb-6 space-y-4 rounded-2xl border border-sand-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-bold text-ink">
              <SlidersHorizontal size={16} className="text-brand-600" /> Filters
              {activeFilters > 0 && (
                <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs text-white">{activeFilters}</span>
              )}
            </div>
            {activeFilters > 0 && (
              <button onClick={reset} className="text-sm font-medium text-ink-muted hover:text-brand-700">
                Clear all
              </button>
            )}
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            <FilterGroup label="Country/Region" options={uniRegions} value={region} onChange={setRegion} />
            <FilterGroup label="Type" options={uniTypes} value={type} onChange={setType} />
            <FilterGroup label="Field" options={uniFields} value={field} onChange={setField} allLabel="Any field" />
            <FilterGroup label="Degree Level" options={["Undergraduate", "Postgraduate"]} value={level} onChange={setLevel} allLabel="Any level" />
          </div>
        </div>

        {/* Results */}
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-ink-muted">
            <span className="font-bold text-ink">{results.length}</span> universit
            {results.length === 1 ? "y" : "ies"}
          </p>
        </div>

        {results.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {results.map((u) => (
              <UniversityCard key={u.id} u={u} />
            ))}
          </div>
        ) : (
          <EmptyState onReset={reset} />
        )}
      </div>
    </div>
  );
}

function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-2xl border border-dashed border-sand-300 bg-white py-16 text-center">
      <div className="text-4xl">🔍</div>
      <h3 className="mt-3 text-lg font-bold text-ink">No universities match those filters</h3>
      <p className="mt-1 text-ink-muted">Try widening your search or clearing a filter.</p>
      <button
        onClick={onReset}
        className="mt-4 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
      >
        Clear filters
      </button>
    </div>
  );
}
