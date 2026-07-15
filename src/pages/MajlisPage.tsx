import { useEffect, useState } from "react";
import { CalendarDays, Clock, Trophy, Users, Copy, Check, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { programs } from "@/data/programs";
import { daysUntil, deadlineLabel, formatDate } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

// Ramadan 2026 window (approximate)
const RAMADAN_START = new Date("2026-02-18");
const RAMADAN_END = new Date("2026-03-19");
function isRamadan(iso: string) {
  const d = new Date(iso);
  return d >= RAMADAN_START && d <= RAMADAN_END;
}

const UAE_UNIVERSITIES = [
  "Khalifa University",
  "UAEU",
  "NYU Abu Dhabi",
  "Amer. Uni. Sharjah",
  "HCT",
  "Zayed University",
  "University of Dubai",
  "Al Ain University",
];

function useCountdown(targetIso: string) {
  const [time, setTime] = useState({ d: 0, h: 0, m: 0, s: 0 });
  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, new Date(targetIso).getTime() - Date.now());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      setTime({ d, h, m, s });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [targetIso]);
  return time;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="glass-card px-4 py-3 min-w-[60px] text-center">
        <span className="font-mono text-2xl font-black shimmer-text tabular-nums">
          {String(value).padStart(2, "0")}
        </span>
      </div>
      <span className="text-[10px] uppercase tracking-widest text-white/40">{label}</span>
    </div>
  );
}

export default function MajlisPage() {
  const { t, isRTL } = useLang();
  const [teamMembers, setTeamMembers] = useState<string[]>([]);
  const [copied, setCopied] = useState(false);

  const hackathons = programs
    .filter((p) => p.type === "Hackathon" && daysUntil(p.deadline) >= 0)
    .sort((a, b) => daysUntil(a.deadline) - daysUntil(b.deadline));

  const nextEvent = hackathons[0];
  const countdown = useCountdown(nextEvent?.deadline ?? new Date(Date.now() + 30 * 86400000).toISOString());

  const toggleMember = (uni: string) =>
    setTeamMembers((prev) =>
      prev.includes(uni) ? prev.filter((u) => u !== uni) : prev.length < 4 ? [...prev, uni] : prev
    );

  const copyTeam = () => {
    const text = `🏆 Team assembled for ${nextEvent?.title ?? "next hackathon"}:\n${teamMembers.join(", ")}\n\n#Massar #UAE`;
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div dir={isRTL ? "rtl" : "ltr"}>
      {/* ── HERO ── */}
      <div className="navy-hero arabesque-bg relative overflow-hidden py-20">
        <div className="container-page relative z-10 text-center">
          <span className="rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold-400">
            The UAE Student Arena
          </span>
          <h1 className="mt-4 text-4xl font-black md:text-5xl">
            <span className="shimmer-text">المجلس</span>
            <span className="ml-3 text-white/60 text-3xl font-light">/ The Majlis</span>
          </h1>
          <p className="mt-3 text-sm text-white/50 max-w-md mx-auto">
            Your dedicated space for UAE student events, coding challenges, and government-backed hackathons.
          </p>

          {/* Countdown */}
          {nextEvent && (
            <div className="mt-10">
              <p className="mb-3 text-xs uppercase tracking-widest text-white/40">
                Next: <span className="text-gold-400 font-semibold">{nextEvent.title}</span>
              </p>
              <div className="flex items-start justify-center gap-3">
                <CountdownUnit value={countdown.d} label="Days" />
                <span className="pt-3 text-2xl font-thin text-white/30">:</span>
                <CountdownUnit value={countdown.h} label="Hours" />
                <span className="pt-3 text-2xl font-thin text-white/30">:</span>
                <CountdownUnit value={countdown.m} label="Mins" />
                <span className="pt-3 text-2xl font-thin text-white/30">:</span>
                <CountdownUnit value={countdown.s} label="Secs" />
              </div>
              <p className="mt-3 text-xs text-white/30">Deadline: {formatDate(nextEvent.deadline)}</p>
            </div>
          )}
        </div>

        {/* Decorative floating orbs */}
        <div className="absolute top-10 left-[10%] h-32 w-32 rounded-full opacity-10 blur-3xl animate-float" style={{ background: "#C5A059", animationDelay: "0s" }} />
        <div className="absolute bottom-10 right-[15%] h-24 w-24 rounded-full opacity-8 blur-2xl animate-float" style={{ background: "#17a688", animationDelay: "1.5s" }} />
      </div>

      <div className="container-page py-10 space-y-10">
        {/* ── TEAM FORMATION ── */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <Users size={20} className="text-gold-500" />
            <h2 className="text-lg font-bold text-ink">One-Click Team Formation</h2>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-medium text-brand-700">
              Max 4 universities
            </span>
          </div>
          <p className="mb-4 text-sm text-ink-muted">
            Tap universities to assemble your cross-institution team for <strong>{nextEvent?.title ?? "the next hackathon"}</strong>.
          </p>

          <div className="flex flex-wrap gap-2 mb-4">
            {UAE_UNIVERSITIES.map((uni) => {
              const active = teamMembers.includes(uni);
              return (
                <button
                  key={uni}
                  onClick={() => toggleMember(uni)}
                  disabled={!active && teamMembers.length >= 4}
                  className={cn(
                    "rounded-full border px-3.5 py-1.5 text-sm font-medium transition-all",
                    active
                      ? "border-gold-500 bg-gold-500/15 text-gold-700 shadow-gold-glow"
                      : "border-sand-200 bg-white text-ink-soft hover:border-gold-400 hover:text-gold-700 disabled:opacity-30"
                  )}
                >
                  {active && <span className="mr-1">✓</span>}
                  {uni}
                </button>
              );
            })}
          </div>

          {teamMembers.length > 0 && (
            <div className="glass-card-light flex items-center gap-3 px-4 py-3">
              <div className="flex-1">
                <p className="text-xs text-ink-muted mb-1">Your team</p>
                <p className="text-sm font-semibold text-ink">{teamMembers.join(" · ")}</p>
              </div>
              <button
                onClick={copyTeam}
                className="flex items-center gap-1.5 rounded-full border border-gold-500/40 bg-gold-500/10 px-3 py-1.5 text-xs font-semibold text-gold-700 transition hover:bg-gold-500/20"
              >
                {copied ? <><Check size={13} /> Copied!</> : <><Copy size={13} /> Copy team link</>}
              </button>
            </div>
          )}
        </section>

        <div className="gold-divider" />

        {/* ── HACKATHON CALENDAR ── */}
        <section>
          <div className="mb-4 flex items-center gap-2">
            <CalendarDays size={20} className="text-brand-600" />
            <h2 className="text-lg font-bold text-ink">Upcoming Events</h2>
          </div>

          {hackathons.length === 0 ? (
            <div className="rounded-2xl border border-sand-200 bg-white py-12 text-center text-ink-muted">
              <Trophy size={32} className="mx-auto mb-3 opacity-30" />
              <p>No upcoming hackathons right now. Check back soon.</p>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {hackathons.map((p) => {
                const { text: deadlineText, tone } = deadlineLabel(p.deadline);
                const ramadan = isRamadan(p.deadline);
                return (
                  <Link
                    key={p.id}
                    to={`/programs/${p.slug}`}
                    className="group glass-card-light hover:shadow-glass-hover flex flex-col gap-3 p-5 transition-all duration-200 hover:-translate-y-1"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <span className="text-sm font-bold text-ink group-hover:text-brand-700 leading-snug flex-1">
                        {p.title}
                        {ramadan && <span className="ml-1.5">🌙</span>}
                      </span>
                      <span className={cn(
                        "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide",
                        tone === "urgent" && "bg-red-50 text-red-600",
                        tone === "soon" && "bg-amber-50 text-amber-700",
                        tone === "open" && "bg-green-50 text-green-700",
                        tone === "closed" && "bg-sand-100 text-ink-muted",
                      )}>
                        {deadlineText}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-ink-muted">
                      <Zap size={12} className="text-gold-500" />
                      <span>{p.organizer}</span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-ink-muted">
                      <Clock size={12} />
                      <span>Deadline {formatDate(p.deadline)}</span>
                    </div>
                    {ramadan && (
                      <p className="rounded-xl bg-amber-50 px-3 py-1.5 text-xs text-amber-700">
                        🌙 Ramadan timings apply — adjusted schedule
                      </p>
                    )}
                    {p.cost === 0 && (
                      <span className="self-start rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-700">
                        Free to enter
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          )}
        </section>

        <div className="gold-divider" />

        {/* ── UAE INNOVATION INFO ── */}
        <section className="glass-card-light p-6">
          <h3 className="font-bold text-ink mb-2 flex items-center gap-2">
            🇦🇪 UAE Innovation Month
          </h3>
          <p className="text-sm text-ink-muted leading-relaxed">
            The UAE government designates <strong>February</strong> as UAE Innovation Month — a nationwide initiative launched by Sheikh Mohammed bin Rashid Al Maktoum. Hackathons and STEM programs during this period may receive accelerated Golden Visa processing for winners.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {["Dubai Fitness Challenge", "UAE Innovation Month", "GITEX Youth", "UAE Hackathon"].map((tag) => (
              <span key={tag} className="chip-gold px-3 py-1 rounded-full text-xs">{tag}</span>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
