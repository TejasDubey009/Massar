import type { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  children?: ReactNode;
}) {
  return (
    <section className="mesh-hero border-b border-sand-200">
      <div className="container-page py-10 sm:py-12">
        <div className="text-sm font-semibold uppercase tracking-wide text-brand-600">{eyebrow}</div>
        <h1 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-ink-soft">{subtitle}</p>
        {children}
      </div>
    </section>
  );
}
