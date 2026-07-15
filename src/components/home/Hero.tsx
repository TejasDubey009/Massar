import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { key: "universities", label: "Universities", path: "/universities", placeholder: "Try “Khalifa”, “AI”, “Engineering”…" },
  { key: "schools", label: "Schools", path: "/schools", placeholder: "Try “British”, “IB”, “Dubai”…" },
  { key: "programs", label: "Programs & Hackathons", path: "/programs", placeholder: "Try “hackathon”, “robotics”, “scholarship”…" },
] as const;

const quick = [
  { label: "Universities in the UAE", to: "/universities?region=UAE" },
  { label: "Outstanding schools", to: "/schools?khda=Outstanding" },
  { label: "Free hackathons", to: "/programs?type=Hackathon" },
  { label: "Perks with student ID", to: "/perks" },
];

export function Hero() {
  const [tab, setTab] = useState<(typeof tabs)[number]["key"]>("universities");
  const [q, setQ] = useState("");
  const navigate = useNavigate();
  const active = tabs.find((t) => t.key === tab)!;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`${active.path}?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <section className="mesh-hero relative overflow-hidden border-b border-sand-200">
      <div className="container-page relative py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-sand-200 bg-white/70 px-3.5 py-1.5 text-sm font-medium text-brand-700 shadow-soft">
            <Sparkles size={15} className="text-gold-500" />
            Built for students across the UAE & Middle East
          </div>
          <h1 className="text-balance font-display text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            Find your <span className="text-brand-600">path</span>.
            <br className="hidden sm:block" /> From school to university and beyond.
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-ink-soft">
            Discover and compare schools, universities, programs and hackathons — plus the perks and
            experiences you can unlock as a student. One place, from Grade 6 to graduation.
          </p>

          <div className="mx-auto mt-8 max-w-2xl">
            <div className="mb-2 flex justify-center gap-1.5">
              {tabs.map((t) => (
                <button
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={cn(
                    "rounded-full px-3.5 py-1.5 text-sm font-semibold transition",
                    tab === t.key ? "bg-ink text-white" : "text-ink-soft hover:bg-white/70"
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <form
              onSubmit={submit}
              className="flex items-center gap-2 rounded-full border border-sand-200 bg-white p-2 pl-5 shadow-lift"
            >
              <Search size={20} className="shrink-0 text-ink-muted" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={active.placeholder}
                className="w-full bg-transparent text-[0.98rem] outline-none placeholder:text-ink-muted"
              />
              <button
                type="submit"
                className="shrink-0 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700"
              >
                Search
              </button>
            </form>
          </div>

          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {quick.map((qk) => (
              <button
                key={qk.label}
                onClick={() => navigate(qk.to)}
                className="rounded-full border border-sand-200 bg-white/70 px-3.5 py-1.5 text-sm text-ink-soft transition hover:border-brand-400 hover:text-brand-700"
              >
                {qk.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
