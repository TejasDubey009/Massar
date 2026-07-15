import { useEffect, useRef, useState } from "react";
import { Search, X, Building2, CalendarClock, Ticket } from "lucide-react";
import { Link } from "react-router-dom";
import { universities } from "@/data/universities";
import { programs } from "@/data/programs";
import { perks } from "@/data/perks";
import { cn } from "@/lib/utils";

type Result =
  | { kind: "university"; id: string; label: string; sub: string; to: string }
  | { kind: "program"; id: string; label: string; sub: string; to: string }
  | { kind: "perk"; id: string; label: string; sub: string; to: string };

function search(q: string): Result[] {
  if (!q.trim()) return [];
  const term = q.toLowerCase();
  const results: Result[] = [];

  universities.slice(0, 50).forEach((u) => {
    if (u.name.toLowerCase().includes(term) || u.city.toLowerCase().includes(term) || u.country.toLowerCase().includes(term)) {
      results.push({ kind: "university", id: u.id, label: u.name, sub: `${u.city}, ${u.country}`, to: `/universities/${u.slug}` });
    }
  });
  programs.forEach((p) => {
    if (p.title.toLowerCase().includes(term) || p.organizer.toLowerCase().includes(term)) {
      results.push({ kind: "program", id: p.id, label: p.title, sub: p.organizer, to: `/programs/${p.slug}` });
    }
  });
  perks.forEach((p) => {
    if (p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term)) {
      results.push({ kind: "perk", id: p.id, label: p.name, sub: p.brand, to: `/perks` });
    }
  });

  return results.slice(0, 8);
}

const icons = { university: <Building2 size={15} />, program: <CalendarClock size={15} />, perk: <Ticket size={15} /> };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const results = search(q);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") { e.preventDefault(); setOpen(true); }
      if (e.key === "Escape") setOpen(false);
    };
    const onCustom = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener("open-palette", onCustom);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("open-palette", onCustom); };
  }, []);

  useEffect(() => {
    if (open) { setQ(""); setTimeout(() => inputRef.current?.focus(), 60); }
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[9998] flex items-start justify-center pt-[15vh] px-4"
      onClick={(e) => e.target === e.currentTarget && setOpen(false)}
    >
      {/* Backdrop */}
      <div className="absolute inset-0 bg-navy-900/60 backdrop-blur-sm animate-fade-in" />

      {/* Palette box */}
      <div className="relative z-10 w-full max-w-lg animate-scale-in glass-card overflow-hidden">
        {/* Input row */}
        <div className="flex items-center gap-3 border-b border-white/10 px-4 py-3.5">
          <Search size={18} className="shrink-0 text-gold-400" />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search universities, programs, perks…"
            className="flex-1 bg-transparent text-sm text-white placeholder-white/40 outline-none"
          />
          <button onClick={() => setOpen(false)} className="text-white/40 hover:text-white transition">
            <X size={18} />
          </button>
        </div>

        {/* Results */}
        {results.length > 0 ? (
          <ul className="max-h-80 overflow-y-auto py-2">
            {results.map((r) => (
              <li key={r.id}>
                <Link
                  to={r.to}
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-3 px-4 py-2.5 text-sm transition hover:bg-white/10"
                >
                  <span className={cn("shrink-0 text-gold-400")}>{icons[r.kind]}</span>
                  <span>
                    <span className="font-medium text-white">{r.label}</span>
                    <span className="ml-2 text-xs text-white/40">{r.sub}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : q.trim() ? (
          <p className="py-8 text-center text-sm text-white/40">No results for "{q}"</p>
        ) : (
          <div className="flex items-center gap-2 px-4 py-5 text-xs text-white/30">
            <span>Type to search universities, programs, and perks</span>
            <kbd className="ml-auto rounded border border-white/20 px-1.5 py-0.5 font-mono text-[10px]">ESC</kbd>
          </div>
        )}

        {results.length > 0 && (
          <div className="flex items-center justify-between border-t border-white/10 px-4 py-2 text-[10px] text-white/25">
            <span>↑↓ navigate</span>
            <span>↵ open</span>
            <span>ESC close</span>
          </div>
        )}
      </div>
    </div>
  );
}
