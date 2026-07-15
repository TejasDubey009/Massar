import { Link } from "react-router-dom";
import { Logo } from "@/components/ui/Logo";

const cols = [
  {
    title: "Discover",
    links: [
      { to: "/universities", label: "Universities" },
      { to: "/schools", label: "Schools (K-12)" },
      { to: "/programs", label: "Programs & Hackathons" },
      { to: "/compare", label: "Compare" },
    ],
  },
  {
    title: "Grow",
    links: [
      { to: "/explore", label: "Explore activities" },
      { to: "/perks", label: "Student perks" },
      { to: "/saved", label: "Your saved list" },
    ],
  },
  {
    title: "Regions",
    links: [
      { to: "/universities?region=UAE", label: "UAE" },
      { to: "/universities?region=Middle East", label: "Middle East" },
      { to: "/universities?region=Global", label: "Global" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-20 border-t border-sand-200 bg-white">
      <div className="container-page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <Logo />
          <p className="mt-4 max-w-xs text-sm text-ink-muted">
            Find your path. Discover and compare schools, universities, programs and student perks across the
            UAE, the Middle East and the world.
          </p>
        </div>
        {cols.map((c) => (
          <div key={c.title}>
            <h4 className="mb-3 text-sm font-bold uppercase tracking-wide text-ink">{c.title}</h4>
            <ul className="space-y-2.5">
              {c.links.map((l) => (
                <li key={l.label}>
                  <Link to={l.to} className="text-sm text-ink-muted transition hover:text-brand-700">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-sand-200">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Massar · مسار. Built for students in the UAE & Middle East.</p>
          <p className="text-ink-muted">
            Sample dataset for demonstration — figures are indicative, not official.
          </p>
        </div>
      </div>
    </footer>
  );
}
