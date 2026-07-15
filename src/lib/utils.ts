import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format a large number compactly, e.g. 12500 -> "12.5K" */
export function compact(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, "") + "K";
  return String(n);
}

/** AED currency formatting */
export function aed(n: number): string {
  return new Intl.NumberFormat("en-AE", {
    style: "currency",
    currency: "AED",
    maximumFractionDigits: 0,
  }).format(n);
}

/** Days until an ISO date (negative if past). */
export function daysUntil(iso: string): number {
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const target = new Date(iso);
  target.setHours(0, 0, 0, 0);
  return Math.round((target.getTime() - now.getTime()) / 86_400_000);
}

/** Human deadline label, e.g. "in 12 days", "Closes today", "Closed". */
export function deadlineLabel(iso: string): { text: string; tone: "urgent" | "soon" | "open" | "closed" } {
  const d = daysUntil(iso);
  if (d < 0) return { text: "Closed", tone: "closed" };
  if (d === 0) return { text: "Closes today", tone: "urgent" };
  if (d <= 7) return { text: `${d} day${d === 1 ? "" : "s"} left`, tone: "urgent" };
  if (d <= 30) return { text: `${d} days left`, tone: "soon" };
  return { text: `${d} days left`, tone: "open" };
}

export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

/** Deterministic pick from a palette based on a string key. */
export function hueFromString(s: string, palette: string[]): string {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) % 997;
  return palette[h % palette.length];
}
