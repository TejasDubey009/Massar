import { useEffect, useState } from "react";
import { Star, Trophy, Zap, Crown } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type Tier = { key: string; labelKey: string; icon: React.ReactNode; color: string; min: number };

const TIERS: Tier[] = [
  { key: "explorer",  labelKey: "tierExplorer", icon: <Zap size={14} />,   color: "#64748b", min: 0  },
  { key: "achiever",  labelKey: "tierAchiever", icon: <Star size={14} />,   color: "#0b8770", min: 3  },
  { key: "pioneer",   labelKey: "tierPioneer",  icon: <Trophy size={14} />, color: "#C5A059", min: 7  },
  { key: "elite",     labelKey: "tierElite",    icon: <Crown size={14} />,  color: "#E6B93A", min: 12 },
];

function computeScore(): number {
  try {
    const saved = JSON.parse(localStorage.getItem("massar-saved") ?? "[]").length;
    const lang = localStorage.getItem("massar-lang") ? 1 : 0;
    return saved * 2 + lang;
  } catch {
    return 0;
  }
}

function getCurrentTier(score: number) {
  return [...TIERS].reverse().find((t) => score >= t.min) ?? TIERS[0];
}
function getNextTier(score: number) {
  return TIERS.find((t) => t.min > score);
}

export function RewardsTierBar() {
  const { t } = useLang();
  const [score, setScore] = useState(0);

  useEffect(() => {
    setScore(computeScore());
    const interval = setInterval(() => setScore(computeScore()), 2000);
    return () => clearInterval(interval);
  }, []);

  const current = getCurrentTier(score);
  const next = getNextTier(score);
  const maxScore = TIERS[TIERS.length - 1].min;
  const pct = Math.min(100, (score / maxScore) * 100);

  return (
    <div className="glass-card-light px-5 py-4">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span style={{ color: current.color }}>{current.icon}</span>
          <span className="text-sm font-bold text-ink">{t(current.labelKey)}</span>
          <span className="rounded-full border border-sand-200 bg-sand-50 px-2 py-0.5 text-xs text-ink-muted">
            {score} pts
          </span>
        </div>
        {next && (
          <p className="text-xs text-ink-muted">
            {next.min - score} pts to <span style={{ color: next.color }} className="font-semibold">{t(next.labelKey)}</span>
          </p>
        )}
      </div>
      {/* Progress bar */}
      <div className="relative h-2 overflow-hidden rounded-full bg-sand-200">
        <div
          className="absolute inset-y-0 left-0 rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: `linear-gradient(90deg, ${current.color}, ${next?.color ?? "#E6B93A"})`,
          }}
        />
      </div>
      {/* Tier markers */}
      <div className="mt-2 flex items-center justify-between">
        {TIERS.map((tier) => {
          const reached = score >= tier.min;
          return (
            <div key={tier.key} className={cn("flex flex-col items-center gap-0.5", reached ? "opacity-100" : "opacity-30")}>
              <span style={{ color: tier.color }}>{tier.icon}</span>
              <span className="text-[9px] font-semibold uppercase tracking-wide" style={{ color: tier.color }}>
                {t(tier.labelKey)}
              </span>
            </div>
          );
        })}
      </div>
      {/* Perks unlocked */}
      {score >= 3 && (
        <div className="mt-3 flex items-center gap-2 rounded-xl bg-brand-50 px-3 py-2 text-xs text-brand-700">
          <Star size={12} className="shrink-0" />
          <span>Nol Card 50% off — <strong>Achiever</strong> perk unlocked 🎉</span>
        </div>
      )}
    </div>
  );
}
