import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  reviews,
  size = "sm",
  className,
}: {
  value: number;
  reviews?: number;
  size?: "sm" | "md";
  className?: string;
}) {
  const pct = Math.max(0, Math.min(100, (value / 5) * 100));
  const star = size === "md" ? 18 : 14;
  return (
    <div className={cn("inline-flex items-center gap-1.5", className)}>
      <div className="relative inline-flex">
        <div className="flex text-sand-300">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={star} strokeWidth={2} />
          ))}
        </div>
        <div className="absolute inset-0 flex overflow-hidden text-gold-400" style={{ width: `${pct}%` }}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={star} strokeWidth={2} className="fill-gold-400 shrink-0" />
          ))}
        </div>
      </div>
      <span className={cn("font-semibold text-ink", size === "md" ? "text-base" : "text-sm")}>
        {value.toFixed(1)}
      </span>
      {reviews !== undefined && (
        <span className="text-xs text-ink-muted">({reviews.toLocaleString()})</span>
      )}
    </div>
  );
}
