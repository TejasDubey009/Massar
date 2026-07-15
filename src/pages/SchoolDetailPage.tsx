import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  CalendarClock,
  Check,
  Languages,
  Layers,
  MapPin,
  Sparkles,
  Users,
  UsersRound,
  Wallet,
} from "lucide-react";
import { schools } from "@/data/schools";
import { GradientAvatar } from "@/components/ui/GradientAvatar";
import { Badge } from "@/components/ui/Badge";
import { Rating } from "@/components/ui/Rating";
import { Button } from "@/components/ui/Button";
import { SaveButton } from "@/components/shared/SaveButton";
import { SchoolCard } from "@/components/shared/SchoolCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { aed, compact } from "@/lib/utils";

const khdaTone = (k: string) => (k === "Outstanding" ? "brand" : k === "Very Good" ? "gold" : "neutral");

export default function SchoolDetailPage() {
  const { slug } = useParams();
  const s = schools.find((x) => x.slug === slug);

  if (!s) {
    return (
      <div className="container-page py-20 text-center">
        <h1 className="text-2xl font-bold text-ink">School not found</h1>
        <Button to="/schools" className="mt-4">
          Back to schools
        </Button>
      </div>
    );
  }

  const related = schools
    .filter((x) => x.id !== s.id && (x.emirate === s.emirate || x.curriculum === s.curriculum))
    .slice(0, 3);

  const stats = [
    { icon: <CalendarClock size={16} />, label: "Founded", value: String(s.founded) },
    { icon: <Users size={16} />, label: "Students", value: compact(s.students) },
    { icon: <Layers size={16} />, label: "Grades", value: s.grades },
    { icon: <UsersRound size={16} />, label: "Type", value: s.coed ? "Co-educational" : "Single-sex" },
  ];

  return (
    <div>
      <div className="relative h-44" style={{ backgroundImage: `linear-gradient(120deg, ${s.gradient[0]}, ${s.gradient[1]})` }}>
        <div className="container-page relative flex h-full items-start pt-5">
          <Link
            to="/schools"
            className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3.5 py-1.5 text-sm font-medium text-ink shadow-soft backdrop-blur transition hover:bg-white"
          >
            <ArrowLeft size={16} /> All schools
          </Link>
        </div>
      </div>

      <div className="container-page">
        <div className="-mt-14 rounded-2xl border border-sand-200 bg-white p-6 shadow-lift">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <GradientAvatar name={s.name} gradient={s.gradient} size="xl" className="ring-4 ring-white" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="outline">{s.curriculum}</Badge>
                <Badge tone={khdaTone(s.khda)}>{s.khda}</Badge>
              </div>
              <h1 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                {s.name}
              </h1>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-ink-muted">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={15} /> {s.city}, {s.emirate}
                </span>
                <Rating value={s.rating} reviews={s.reviews} />
              </div>
            </div>
            <SaveButton id={s.id} className="h-11 w-11" />
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-sand-100 pt-6 sm:grid-cols-4">
            {stats.map((st) => (
              <div key={st.label} className="rounded-xl bg-sand-50 p-3">
                <div className="flex items-center gap-1.5 text-xs text-ink-muted">
                  <span className="text-brand-600">{st.icon}</span>
                  {st.label}
                </div>
                <div className="mt-1 font-display text-base font-bold text-ink">{st.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <div className="space-y-8">
            <section>
              <h2 className="mb-4 flex items-center gap-2 text-xl font-bold text-ink">
                <Sparkles size={18} className="text-brand-600" /> Highlights
              </h2>
              <ul className="space-y-3">
                {s.highlights.map((h) => (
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
              <h2 className="mb-4 text-xl font-bold text-ink">What it's known for</h2>
              <div className="flex flex-wrap gap-2">
                {s.tags.map((t) => (
                  <span key={t} className="rounded-full bg-sand-100 px-3.5 py-1.5 text-sm font-medium text-ink-soft">
                    {t}
                  </span>
                ))}
              </div>
            </section>
          </div>

          <aside className="lg:sticky lg:top-20 lg:self-start">
            <div className="rounded-2xl border border-sand-200 bg-white p-5 shadow-card">
              <h3 className="font-bold text-ink">Quick facts</h3>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="flex items-center gap-1.5 text-ink-muted">
                    <Wallet size={14} /> Annual fees
                  </dt>
                  <dd className="text-right font-medium text-ink">
                    {aed(s.feesFrom)}–{aed(s.feesTo)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-muted">Curriculum</dt>
                  <dd className="font-medium text-ink">{s.curriculum}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-ink-muted">Regulator rating</dt>
                  <dd>
                    <Badge tone={khdaTone(s.khda)}>{s.khda}</Badge>
                  </dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-1.5 text-ink-muted">
                    <Languages size={14} /> Languages
                  </dt>
                  <dd className="text-right font-medium text-ink">{s.languages.join(", ")}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {related.length > 0 && (
          <div className="mt-14">
            <SectionHeading eyebrow="Similar schools" title="You might also consider" to="/schools" />
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <SchoolCard key={r.id} s={r} />
              ))}
            </div>
          </div>
        )}
        <div className="h-10" />
      </div>
    </div>
  );
}
