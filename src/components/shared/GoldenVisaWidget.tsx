import { useState } from "react";
import { CheckCircle2, Circle, ExternalLink } from "lucide-react";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

type Criterion = { label: string; labelAr: string; met: boolean; hint: string };

const BASE_CRITERIA: Omit<Criterion, "met">[] = [
  { label: "Academic Excellence (GPA ≥ 3.7)", labelAr: "التميز الأكاديمي (GPA ≥ 3.7)", hint: "Maintain a GPA of 3.7 or higher" },
  { label: "Hackathon Win or Award", labelAr: "فوز في هاكاثون أو جائزة", hint: "Win or place at a national/international hackathon" },
  { label: "QS Top 200 University", labelAr: "جامعة ضمن أفضل 200 QS", hint: "Enrolled in or accepted to a top-200 QS ranked university" },
  { label: "UAE Residency / Citizenship", labelAr: "الإقامة في الإمارات / الجنسية", hint: "Hold UAE residency visa or citizenship" },
];

function Arc({ pct }: { pct: number }) {
  const r = 40;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct / 100);
  return (
    <svg viewBox="0 0 100 100" className="h-36 w-36 -rotate-90">
      <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(197,160,89,0.12)" strokeWidth="10" />
      <circle
        cx="50" cy="50" r={r} fill="none"
        stroke="url(#gold-grad)" strokeWidth="10"
        strokeLinecap="round"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        style={{ transition: "stroke-dashoffset 1.2s cubic-bezier(0.22,1,0.36,1)" }}
      />
      <defs>
        <linearGradient id="gold-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C5A059" />
          <stop offset="100%" stopColor="#E6B93A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function GoldenVisaWidget({ qsRank }: { qsRank?: number }) {
  const { t, isRTL } = useLang();
  const [checked, setChecked] = useState<boolean[]>([false, false, qsRank ? qsRank <= 200 : false, false]);

  const criteria: Criterion[] = BASE_CRITERIA.map((c, i) => ({ ...c, met: checked[i] }));
  const metCount = criteria.filter((c) => c.met).length;
  const pct = Math.round((metCount / criteria.length) * 100);

  const toggle = (i: number) =>
    setChecked((prev) => prev.map((v, j) => (j === i ? !v : v)));

  return (
    <div className="glass-card-light p-5">
      <div className={cn("flex gap-4 items-start", isRTL && "flex-row-reverse")}>
        {/* Arc */}
        <div className="relative shrink-0">
          <Arc pct={pct} />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-black shimmer-text">{pct}%</span>
            <span className="text-[9px] uppercase tracking-widest text-ink-muted">eligible</span>
          </div>
        </div>
        {/* Criteria */}
        <div className="flex-1">
          <div className="mb-3">
            <h4 className="font-bold text-ink">{t("goldenVisa")}</h4>
            <p className="text-xs text-ink-muted mt-0.5">UAE 10-Year Golden Visa Pathway</p>
          </div>
          <ul className="space-y-2">
            {criteria.map((c, i) => (
              <li
                key={i}
                className={cn("flex items-center gap-2 cursor-pointer rounded-xl px-2 py-1.5 transition hover:bg-sand-100", isRTL && "flex-row-reverse")}
                onClick={() => toggle(i)}
                role="checkbox"
                aria-checked={c.met}
              >
                {c.met
                  ? <CheckCircle2 size={16} className="shrink-0 text-gold-500" />
                  : <Circle size={16} className="shrink-0 text-sand-400" />
                }
                <span className={cn("text-xs leading-snug", c.met ? "text-ink font-medium" : "text-ink-muted")}>
                  {isRTL ? c.labelAr : c.label}
                </span>
              </li>
            ))}
          </ul>
          {pct === 100 && (
            <div className="mt-3 flex items-center gap-1.5 rounded-xl border border-gold-500/30 bg-gold-50 px-3 py-2 text-xs text-gold-700 animate-pulse-gold">
              🏆 You may qualify! Check the official ICA portal.
              <a href="https://icp.gov.ae" target="_blank" rel="noopener noreferrer" className="ml-auto">
                <ExternalLink size={11} />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
