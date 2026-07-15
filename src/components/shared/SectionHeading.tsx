import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  to,
  linkLabel = "See all",
  action,
}: {
  eyebrow?: ReactNode;
  title: string;
  subtitle?: string;
  to?: string;
  linkLabel?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex items-end justify-between gap-4">
      <div>
        {eyebrow && (
          <div className="mb-1.5 text-sm font-semibold uppercase tracking-wide text-brand-600">{eyebrow}</div>
        )}
        <h2 className="text-2xl font-bold text-ink sm:text-[1.75rem]">{title}</h2>
        {subtitle && <p className="mt-1.5 max-w-2xl text-ink-muted">{subtitle}</p>}
      </div>
      {action}
      {to && !action && (
        <Link
          to={to}
          className="group hidden shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-brand-800 sm:inline-flex"
        >
          {linkLabel}
          <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      )}
    </div>
  );
}
