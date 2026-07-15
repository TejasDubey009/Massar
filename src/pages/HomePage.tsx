import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  CalendarClock,
  Compass,
  GitCompareArrows,
  GraduationCap,
  School,
  Sparkles,
  Ticket,
  TrendingUp,
} from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { LiveLeaderboard } from "@/components/home/LiveLeaderboard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { UniversityCard } from "@/components/shared/UniversityCard";
import { SchoolCard } from "@/components/shared/SchoolCard";
import { ProgramCard } from "@/components/shared/ProgramCard";
import { PerkCard } from "@/components/shared/PerkCard";
import { Button } from "@/components/ui/Button";
import { universities } from "@/data/universities";
import { schools } from "@/data/schools";
import { programs } from "@/data/programs";
import { perks } from "@/data/perks";
import { exploreItems } from "@/data/explore";
import { daysUntil } from "@/lib/utils";

const categories = [
  {
    to: "/universities",
    label: "Universities",
    desc: "Search, filter & compare",
    icon: Building2,
    count: `${universities.length} listed`,
    from: "#0b8770",
    to2: "#0a6c5b",
  },
  {
    to: "/schools",
    label: "Schools (K-12)",
    desc: "British, American, IB & more",
    icon: School,
    count: `${schools.length} listed`,
    from: "#1a6fa5",
    to2: "#0d4c78",
  },
  {
    to: "/programs",
    label: "Programs & Hackathons",
    desc: "Matched to your level",
    icon: CalendarClock,
    count: `${programs.length} open`,
    from: "#c47313",
    to2: "#8a4f10",
  },
  {
    to: "/explore",
    label: "Explore",
    desc: "Things to do at school",
    icon: Compass,
    count: `${exploreItems.length} ideas`,
    from: "#7b2ff7",
    to2: "#5a1fb0",
  },
  {
    to: "/perks",
    label: "Student Perks",
    desc: "Free stuff with a student ID",
    icon: Ticket,
    count: `${perks.length} deals`,
    from: "#0e7490",
    to2: "#0b5c6f",
  },
  {
    to: "/compare",
    label: "Compare",
    desc: "Up to 4 side by side",
    icon: GitCompareArrows,
    count: "New",
    from: "#a8324a",
    to2: "#7a1f2b",
  },
];

const levels = [
  {
    to: "/programs?level=middle",
    label: "Middle School",
    sub: "Grades 6–8",
    blurb: "Clubs, robotics, first competitions and camps to spark interest.",
    emoji: "🌱",
  },
  {
    to: "/programs?level=high",
    label: "High School",
    sub: "Grades 9–12",
    blurb: "Hackathons, olympiads, summer programs and scholarship prep.",
    emoji: "🚀",
  },
  {
    to: "/programs?level=undergrad",
    label: "Undergraduate",
    sub: "University",
    blurb: "Competitive hackathons, internships, fellowships and prizes.",
    emoji: "🎓",
  },
];

export default function HomePage() {
  const featuredUnis = [...universities]
    .filter((u) => u.region === "UAE")
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const topSchools = [...schools]
    .filter((s) => s.khda === "Outstanding")
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 3);

  const upcoming = [...programs]
    .filter((p) => daysUntil(p.deadline) >= 0)
    .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline))
    .slice(0, 4);

  const featuredPerks = perks.filter((p) => p.featured).slice(0, 4);

  return (
    <div>
      <Hero />

      {/* Stat strip */}
      <section className="border-b border-sand-200 bg-white">
        <div className="container-page grid grid-cols-2 gap-4 py-6 sm:grid-cols-4">
          <Stat value={`${universities.length}+`} label="Universities" />
          <Stat value={`${schools.length}+`} label="Schools (K-12)" />
          <Stat value={`${programs.length}+`} label="Programs & hackathons" />
          <Stat value={`${perks.length}+`} label="Student perks" />
        </div>
      </section>

      {/* Categories */}
      <section className="container-page py-14">
        <SectionHeading
          eyebrow="Start here"
          title="Everything a student needs, in one place"
          subtitle="From choosing a school to landing a scholarship — explore by what you need right now."
        />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((c) => (
            <Link
              key={c.label}
              to={c.to}
              className="group relative overflow-hidden rounded-2xl border border-sand-200 bg-white p-5 shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift"
            >
              <div className="flex items-center justify-between">
                <span
                  className="grid h-12 w-12 place-items-center rounded-xl text-white shadow-soft"
                  style={{ backgroundImage: `linear-gradient(135deg, ${c.from}, ${c.to2})` }}
                >
                  <c.icon size={22} />
                </span>
                <span className="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-semibold text-ink-soft">
                  {c.count}
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold text-ink group-hover:text-brand-700">{c.label}</h3>
              <p className="mt-1 text-sm text-ink-muted">{c.desc}</p>
              <ArrowRight
                size={18}
                className="mt-3 text-brand-600 transition-transform group-hover:translate-x-1"
              />
            </Link>
          ))}
        </div>
      </section>

      {/* Level selector */}
      <section className="border-y border-sand-200 bg-white">
        <div className="container-page py-14">
          <SectionHeading
            eyebrow="Matched to you"
            title="Where are you in your journey?"
            subtitle="We surface programs, hackathons and ideas that fit your stage — not a wall of things you can't enter yet."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {levels.map((l) => (
              <Link
                key={l.label}
                to={l.to}
                className="group flex flex-col rounded-2xl border border-sand-200 bg-sand-50 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand-300 hover:shadow-lift"
              >
                <span className="text-3xl">{l.emoji}</span>
                <h3 className="mt-3 text-lg font-bold text-ink">{l.label}</h3>
                <span className="text-sm font-semibold text-brand-600">{l.sub}</span>
                <p className="mt-2 text-sm text-ink-muted">{l.blurb}</p>
                <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-brand-700">
                  See what fits <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured universities */}
      <section className="container-page py-14">
        <SectionHeading
          eyebrow="Top rated"
          title="Featured universities in the UAE"
          subtitle="Sorted by student rating. Add up to four to compare side by side."
          to="/universities"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featuredUnis.map((u) => (
            <UniversityCard key={u.id} u={u} />
          ))}
        </div>
      </section>

      {/* Live Leaderboard */}
      <section className="border-y border-sand-200 bg-sand-50 py-14">
        <div className="container-page mx-auto max-w-4xl">
          <LiveLeaderboard />
        </div>
      </section>

      {/* Upcoming deadlines */}
      <section className="border-y border-sand-200 bg-gradient-to-b from-white to-sand-50">
        <div className="container-page py-14">
          <SectionHeading
            eyebrow={
              <span className="inline-flex items-center gap-1">
                <TrendingUp size={14} /> Don't miss
              </span>
            }
            title="Deadlines coming up"
            subtitle="The next application windows across hackathons, competitions, scholarships and summer programs."
            to="/programs"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {upcoming.map((p) => (
              <ProgramCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* Top schools */}
      <section className="container-page py-14">
        <SectionHeading
          eyebrow="K-12"
          title="Outstanding schools"
          subtitle="KHDA Outstanding-rated schools across the Emirates."
          to="/schools"
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {topSchools.map((s) => (
            <SchoolCard key={s.id} s={s} />
          ))}
        </div>
      </section>

      {/* Perks */}
      <section className="border-y border-sand-200 bg-white">
        <div className="container-page py-14">
          <SectionHeading
            eyebrow={
              <span className="inline-flex items-center gap-1">
                <Sparkles size={14} /> Free & discounted
              </span>
            }
            title="Perks you can unlock with a student ID"
            subtitle="Software, transport, music, travel and more — verified student offers that actually work in the UAE."
            to="/perks"
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredPerks.map((p) => (
              <PerkCard key={p.id} p={p} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA band */}
      <section className="container-page py-16">
        <div className="relative overflow-hidden rounded-3xl bg-brand-700 px-8 py-14 text-center text-white shadow-lift sm:px-12">
          <div
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "radial-gradient(50% 60% at 80% 0%, rgba(238,196,86,0.4), transparent 60%), radial-gradient(40% 50% at 0% 100%, rgba(255,255,255,0.15), transparent 60%)",
            }}
          />
          <div className="relative mx-auto max-w-2xl">
            <GraduationCap size={40} className="mx-auto text-gold-300" />
            <h2 className="mt-4 font-display text-3xl font-extrabold sm:text-4xl">
              Your path starts with one search
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-brand-50">
              Build a shortlist, track deadlines and discover what's possible — whether you're in Grade 6 or
              final-year undergrad.
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Button to="/universities" variant="gold" size="lg">
                Explore universities
              </Button>
              <Button
                to="/programs"
                size="lg"
                className="border border-white/30 bg-white/10 text-white hover:bg-white/20"
              >
                Find a program
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="text-center sm:text-left">
      <div className="font-display text-3xl font-extrabold text-brand-700">{value}</div>
      <div className="mt-0.5 text-sm text-ink-muted">{label}</div>
    </div>
  );
}
