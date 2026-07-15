import { useState } from "react";
import { QrCode, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { useLang } from "@/context/LanguageContext";

// A static decorative QR pattern (purely visual)
function QRPattern() {
  return (
    <svg viewBox="0 0 60 60" className="h-28 w-28" aria-hidden>
      <rect x="2" y="2" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
      <rect x="6" y="6" width="10" height="10" rx="1" fill="currentColor"/>
      <rect x="40" y="2" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
      <rect x="44" y="6" width="10" height="10" rx="1" fill="currentColor"/>
      <rect x="2" y="40" width="18" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="2"/>
      <rect x="6" y="44" width="10" height="10" rx="1" fill="currentColor"/>
      <rect x="24" y="2" width="4" height="4" fill="currentColor"/>
      <rect x="30" y="2" width="4" height="4" fill="currentColor"/>
      <rect x="24" y="8" width="4" height="4" fill="currentColor"/>
      <rect x="30" y="8" width="4" height="4" fill="currentColor"/>
      <rect x="24" y="24" width="14" height="4" fill="currentColor"/>
      <rect x="24" y="30" width="4" height="14" fill="currentColor"/>
      <rect x="34" y="30" width="4" height="4" fill="currentColor"/>
      <rect x="40" y="30" width="18" height="4" fill="currentColor"/>
      <rect x="44" y="36" width="4" height="10" fill="currentColor"/>
      <rect x="50" y="36" width="4" height="4" fill="currentColor"/>
      <rect x="54" y="42" width="4" height="4" fill="currentColor"/>
      <rect x="2" y="24" width="14" height="4" fill="currentColor"/>
      <rect x="4" y="30" width="4" height="8" fill="currentColor"/>
    </svg>
  );
}

export function StudentIDCard({ name = "Your Name", university = "Your University", studentId = "2024-00000" }: {
  name?: string;
  university?: string;
  studentId?: string;
}) {
  const [flipped, setFlipped] = useState(false);
  const { t } = useLang();

  const handleFlip = () => {
    setFlipped((f) => !f);
    if ("vibrate" in navigator) navigator.vibrate(10);
  };

  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2).toUpperCase();

  return (
    <div
      className="relative w-full max-w-sm cursor-pointer select-none"
      style={{ perspective: "1000px" }}
      onClick={handleFlip}
      role="button"
      aria-label={flipped ? "Flip card back" : t("flipCard")}
    >
      <div
        className="relative transition-transform duration-700"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          height: 196,
        }}
      >
        {/* FRONT */}
        <div
          className="absolute inset-0 glass-card overflow-hidden"
          style={{ backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" }}
        >
          {/* Background arabesque subtle */}
          <div className="absolute inset-0 arabesque-bg opacity-30" />
          {/* Navy gradient header strip */}
          <div
            className="absolute inset-x-0 top-0 h-16"
            style={{ background: "linear-gradient(135deg, #0A192F 0%, #142640 100%)" }}
          />
          {/* Massar logo area */}
          <div className="absolute top-3 left-4 flex items-center gap-1.5">
            <Sparkles size={14} className="text-gold-500" />
            <span className="text-xs font-bold tracking-widest text-white/80 uppercase">Massar</span>
          </div>
          {/* Type label */}
          <div className="absolute top-3 right-4">
            <span className="rounded-full bg-white/10 px-2 py-0.5 text-[10px] font-semibold text-white/70 uppercase tracking-wider border border-white/10">
              Student ID
            </span>
          </div>
          {/* Avatar */}
          <div className="absolute top-8 left-4">
            <div
              className="h-16 w-16 rounded-2xl border-2 border-gold-500/50 flex items-center justify-center text-lg font-bold text-white shadow-gold-glow animate-pulse-gold"
              style={{ background: "linear-gradient(135deg, #C5A059 0%, #E6B93A 100%)" }}
            >
              {initials}
            </div>
          </div>
          {/* Text info */}
          <div className="absolute bottom-5 left-4 right-4">
            <p className="text-[10px] font-medium uppercase tracking-widest text-white/40">Full Name</p>
            <p className="text-sm font-bold text-white truncate">{name}</p>
            <p className="mt-0.5 text-[11px] text-white/55 truncate">{university}</p>
          </div>
          {/* Holographic shimmer strip */}
          <div
            className="absolute bottom-0 inset-x-0 h-1.5"
            style={{
              background: "linear-gradient(90deg, #C5A059, #fff8e7, #E6B93A, #C5A059, #fff8e7)",
              backgroundSize: "200% auto",
              animation: "shimmer 2.5s linear infinite",
            }}
          />
          {/* Flip hint */}
          <div className="absolute bottom-3 right-4">
            <p className="text-[9px] uppercase tracking-wider text-white/30">{t("flipCard")}</p>
          </div>
        </div>

        {/* BACK */}
        <div
          className="absolute inset-0 glass-card overflow-hidden flex flex-col items-center justify-center gap-3"
          style={{
            backfaceVisibility: "hidden",
            WebkitBackfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          <div className="absolute inset-0 arabesque-bg opacity-20" />
          <div className="absolute top-3 left-4 flex items-center gap-1.5">
            <QrCode size={14} className="text-gold-400" />
            <span className="text-xs font-bold tracking-widest text-white/60 uppercase">Scan to Verify</span>
          </div>
          <div className="text-white/80 relative z-10">
            <QRPattern />
          </div>
          <div className="relative z-10 text-center">
            <p className="text-[10px] uppercase tracking-widest text-white/40">Student ID</p>
            <p className="font-mono text-sm font-bold text-gold-400">{studentId}</p>
          </div>
          <div className="absolute bottom-0 inset-x-0 h-1"
            style={{
              background: "linear-gradient(90deg, #C5A059, #fff8e7, #E6B93A, #C5A059)",
              backgroundSize: "200% auto",
              animation: "shimmer 2.5s linear infinite",
            }}
          />
        </div>
      </div>
    </div>
  );
}
