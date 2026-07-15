import { cn } from "@/lib/utils";

export function FilterGroup<T extends string>({
  label,
  options,
  value,
  onChange,
  allowAll = true,
  allLabel = "All",
}: {
  label: string;
  options: readonly T[];
  value: T | "all";
  onChange: (v: T | "all") => void;
  allowAll?: boolean;
  allLabel?: string;
}) {
  return (
    <div>
      <div className="mb-1.5 text-xs font-bold uppercase tracking-wide text-ink-muted">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {allowAll && <Chip active={value === "all"} onClick={() => onChange("all")} label={allLabel} />}
        {options.map((o) => (
          <Chip key={o} active={value === o} onClick={() => onChange(o)} label={o} />
        ))}
      </div>
    </div>
  );
}

export function Chip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "rounded-full border px-3 py-1.5 text-sm font-medium transition",
        active
          ? "border-brand-600 bg-brand-600 text-white shadow-soft"
          : "border-sand-200 bg-white text-ink-soft hover:border-brand-400 hover:text-brand-700"
      )}
    >
      {label}
    </button>
  );
}
