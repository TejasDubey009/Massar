import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { PageHero } from "@/components/shared/PageHero";
import { SchoolCard } from "@/components/shared/SchoolCard";
import { FilterGroup } from "@/components/shared/FilterGroup";
import { schools, curricula, emirates, khdaRatings } from "@/data/schools";

type Sort = "rating" | "fees-low" | "fees-high";
const sortLabels: Record<Sort, string> = {
  rating: "Top rated",
  "fees-low": "Lowest fees",
  "fees-high": "Highest fees",
};

export default function SchoolsPage() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const [curriculum, setCurriculum] = useState<(typeof curricula)[number] | "all">("all");
  const [emirate, setEmirate] = useState<(typeof emirates)[number] | "all">("all");
  const [khda, setKhda] = useState<(typeof khdaRatings)[number] | "all">(
    (params.get("khda") as (typeof khdaRatings)[number]) ?? "all"
  );
  const [sort, setSort] = useState<Sort>("rating");

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = schools.filter((s) => {
      if (curriculum !== "all" && s.curriculum !== curriculum) return false;
      if (emirate !== "all" && s.emirate !== emirate) return false;
      if (khda !== "all" && s.khda !== khda) return false;
      if (term) {
        const hay = `${s.name} ${s.city} ${s.emirate} ${s.curriculum} ${s.tags.join(" ")}`.toLowerCase();
        if (!hay.includes(term)) return false;
      }
      return true;
    });
    list = [...list].sort((a, b) => {
      switch (sort) {
        case "fees-low":
          return a.feesFrom - b.feesFrom;
        case "fees-high":
          return b.feesFrom - a.feesFrom;
        default:
          return b.rating - a.rating;
      }
    });
    return list;
  }, [q, curriculum, emirate, khda, sort]);

  const activeFilters = [curriculum !== "all", emirate !== "all", khda !== "all"].filter(Boolean).length;
  const reset = () => {
    setCurriculum("all");
    setEmirate("all");
    setKhda("all");
    setQ("");
  };

  return (
    <div>
      <PageHero
        eyebrow="Schools · K-12"
        title="Find the right school in the UAE"
        subtitle="Compare British, American, IB, CBSE and MoE schools across all seven emirates — by curriculum, KHDA/ADEK rating and fees."
      />
      <div className="container-page py-8">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="flex h-12 flex-1 items-center gap-2 rounded-full border border-sand-200 bg-white px-4 focus-within:border-brand-500">
            <Search size={18} className="text-ink-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name, city or curriculum…"
              className="w-full bg-transparent outline-none placeholder:text-ink-muted"
            />
            {q && (
              <button onClick={() => setQ("")} className="text-ink-muted hover:text-ink">
                <X size={17} />
              </button>
            )}
          </div>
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
          <div className="grid gap-4 md:grid-cols-3">
            <FilterGroup label="Curriculum" options={curricula} value={curriculum} onChange={setCurriculum} />
            <FilterGroup label="Emirate" options={emirates} value={emirate} onChange={setEmirate} />
            <FilterGroup label="Rating" options={khdaRatings} value={khda} onChange={setKhda} allLabel="Any" />
          </div>
        </div>

        <p className="mb-4 text-sm text-ink-muted">
          <span className="font-bold text-ink">{results.length}</span> school{results.length === 1 ? "" : "s"}
        </p>

        {results.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((s) => (
              <SchoolCard key={s.id} s={s} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-sand-300 bg-white py-16 text-center">
            <div className="text-4xl">🏫</div>
            <h3 className="mt-3 text-lg font-bold text-ink">No schools match those filters</h3>
            <button
              onClick={reset}
              className="mt-4 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700"
            >
              Clear filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
