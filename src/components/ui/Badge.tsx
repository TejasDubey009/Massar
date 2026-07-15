import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type Tone = "neutral" | "brand" | "gold" | "urgent" | "soon" | "open" | "closed" | "outline";

const tones: Record<Tone, string> = {
  neutral: "bg-sand-100 text-ink-soft",
  brand: "bg-brand-50 text-brand-700",
  gold: "bg-gold-100 text-gold-700",
  urgent: "bg-red-50 text-red-700",
  soon: "bg-amber-50 text-amber-700",
  open: "bg-brand-50 text-brand-700",
  closed: "bg-sand-100 text-ink-muted",
  outline: "border border-sand-300 text-ink-soft",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-semibold",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
