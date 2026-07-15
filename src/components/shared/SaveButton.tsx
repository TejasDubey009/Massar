import { useState } from "react";
import { Heart } from "lucide-react";
import { useSaved } from "@/context/SavedContext";
import { cn } from "@/lib/utils";

// 8 gold particles burst outward on save
const PARTICLES = Array.from({ length: 8 }, (_, i) => {
  const angle = (i / 8) * 360;
  const rad = (angle * Math.PI) / 180;
  const dist = 28 + Math.random() * 12;
  return {
    x: Math.round(Math.cos(rad) * dist),
    y: Math.round(Math.sin(rad) * dist),
  };
});

export function SaveButton({ id, className }: { id: string; className?: string }) {
  const saved = useSaved();
  const active = saved.has(id);
  const [burst, setBurst] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!active) {
      setBurst(true);
      setTimeout(() => setBurst(false), 650);
    }
    saved.toggle(id);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={active ? "Remove from saved" : "Save"}
      aria-pressed={active}
      className={cn(
        "relative grid h-9 w-9 place-items-center rounded-full border bg-white/90 backdrop-blur transition",
        active
          ? "border-red-200 text-red-500"
          : "border-sand-200 text-ink-muted hover:border-red-200 hover:text-red-500",
        className
      )}
    >
      <Heart size={17} className={cn("transition", active && "fill-red-500")} />

      {/* Gold particle burst */}
      {burst && (
        <span aria-hidden className="pointer-events-none absolute inset-0">
          {PARTICLES.map((p, i) => (
            <span
              key={i}
              className="absolute left-1/2 top-1/2 h-1.5 w-1.5 rounded-full"
              style={{
                background: i % 2 === 0 ? "#C5A059" : "#E6B93A",
                "--px": `${p.x}px`,
                "--py": `${p.y}px`,
                animation: `particle-burst 0.6s ease-out ${i * 30}ms forwards`,
                marginLeft: -3,
                marginTop: -3,
              } as React.CSSProperties}
            />
          ))}
        </span>
      )}
    </button>
  );
}
