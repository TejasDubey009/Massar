import { cn } from "@/lib/utils";

export function Logo({ className, showWord = true }: { className?: string; showWord?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg viewBox="0 0 32 32" className="h-8 w-8 shrink-0" aria-hidden>
        <rect width="32" height="32" rx="8" fill="#0b8770" />
        <path
          d="M8 22V11l6 6 6-6v11"
          fill="none"
          stroke="#eec456"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="24" cy="10" r="2.4" fill="#eec456" />
      </svg>
      {showWord && (
        <span className="font-display text-xl font-extrabold tracking-tight text-ink">
          Massar
          <span className="ml-1 align-middle text-xs font-semibold text-brand-600" dir="rtl">
            مسار
          </span>
        </span>
      )}
    </span>
  );
}
