import { useEffect, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { GitCompareArrows, Heart, Menu, Search, X, Command } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useCompare } from "@/context/CompareContext";
import { useSaved } from "@/context/SavedContext";
import { useLang } from "@/context/LanguageContext";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const compare = useCompare();
  const saved = useSaved();
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, setLang, t } = useLang();

  useEffect(() => { setOpen(false); }, [location.pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/universities?q=${encodeURIComponent(q.trim())}`);
    setQ("");
  };

  const links = [
    { to: "/universities", key: "universities" },
    { to: "/schools", key: "schools" },
    { to: "/programs", key: "programs" },
    { to: "/majlis", key: "majlis" },
    { to: "/perks", key: "perks" },
  ];

  return (
    <header
      className={cn(
        "sticky top-0 z-40 border-b transition-colors",
        scrolled ? "border-sand-200 bg-white/85 backdrop-blur-lg" : "border-transparent bg-sand-50"
      )}
    >
      <div className="container-page flex h-16 items-center gap-4">
        <Link to="/" className="shrink-0">
          <Logo />
        </Link>

        <nav className="ml-2 hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                cn(
                  "rounded-full px-3.5 py-2 text-sm font-medium transition-colors",
                  isActive ? "bg-brand-50 text-brand-700" : "text-ink-soft hover:bg-sand-100 hover:text-ink"
                )
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5">
          {/* ⌘K hint */}
          <button
            onClick={() => window.dispatchEvent(new CustomEvent("open-palette"))}
            className="hidden xl:flex h-10 w-56 items-center gap-2 rounded-full border border-sand-200 bg-white px-3.5 text-sm text-ink-muted hover:border-sand-300 transition"
            aria-label="Open search"
          >
            <Search size={16} className="text-ink-muted" />
            <span className="flex-1 text-left">{t("searchPlaceholder").split("…")[0]}…</span>
            <kbd className="ml-auto flex items-center gap-0.5 rounded border border-sand-200 px-1.5 py-0.5 text-[10px] font-mono text-ink-muted">
              <Command size={10} />K
            </kbd>
          </button>

          {/* Language toggle */}
          <button
            onClick={() => setLang(lang === "en" ? "ar" : "en")}
            className="hidden lg:flex items-center gap-0 rounded-full border border-sand-200 bg-white text-xs font-bold overflow-hidden transition hover:border-gold-500"
            aria-label="Toggle language"
          >
            <span className={cn("px-2.5 py-1.5 transition-colors", lang === "en" ? "bg-navy-900 text-white" : "text-ink-muted hover:text-ink")}>
              EN
            </span>
            <span className={cn("px-2.5 py-1.5 transition-colors font-arabic", lang === "ar" ? "bg-navy-900 text-white" : "text-ink-muted hover:text-ink")}>
              ع
            </span>
          </button>

          <Link
            to="/saved"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink-soft hover:bg-sand-100"
            aria-label="Saved"
          >
            <Heart size={19} />
            {saved.count > 0 && <Counter n={saved.count} />}
          </Link>

          <Link
            to="/compare"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink-soft hover:bg-sand-100"
            aria-label="Compare"
          >
            <GitCompareArrows size={19} />
            {compare.ids.length > 0 && <Counter n={compare.ids.length} tone="brand" />}
          </Link>

          <button
            className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sand-100 lg:hidden"
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-sand-200 bg-white lg:hidden">
          <nav className="container-page flex flex-col py-3">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  cn(
                    "rounded-xl px-4 py-3 text-[0.95rem] font-medium",
                    isActive ? "bg-brand-50 text-brand-700" : "text-ink-soft hover:bg-sand-100"
                  )
                }
              >
                {t(l.key)}
              </NavLink>
            ))}
            {/* Mobile lang toggle */}
            <button
              onClick={() => setLang(lang === "en" ? "ar" : "en")}
              className="mt-2 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-ink-soft hover:bg-sand-100"
            >
              {lang === "en" ? "العربية" : "English"}
            </button>
            <form onSubmit={submit} className="mt-2 px-1">
              <div className="flex h-11 items-center gap-2 rounded-full border border-sand-200 bg-white px-4">
                <Search size={17} className="text-ink-muted" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder={t("searchPlaceholder")}
                  className="w-full bg-transparent text-sm outline-none"
                />
              </div>
            </form>
          </nav>
        </div>
      )}
    </header>
  );
}

function Counter({ n, tone = "red" }: { n: number; tone?: "red" | "brand" }) {
  return (
    <span
      className={cn(
        "absolute -right-0.5 -top-0.5 grid min-w-[18px] place-items-center rounded-full px-1 text-[10px] font-bold text-white",
        tone === "brand" ? "bg-brand-600" : "bg-red-500"
      )}
      style={{ height: 18 }}
    >
      {n}
    </span>
  );
}
